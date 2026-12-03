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
    DayOfWeek: DynamicDayOfWeekSchema,
    EndHour: Type.Number({ description: 'Gets or sets the end hour.' }),
    Id: Type.Integer({ description: 'Gets or sets the id of this instance.', readOnly: true }),
    StartHour: Type.Number({ description: 'Gets or sets the start hour.' }),
    UserId: Type.String({
      format: 'uuid',
      description: 'Gets or sets the id of the associated user.',
      readOnly: true,
    }),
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
    Date: Type.Optional(
      Type.String({ format: 'date-time', description: 'Gets or sets the date.' }),
    ),
    Id: Type.Optional(Type.Integer({ description: 'Gets or sets the identifier.' })),
    ItemId: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the item identifier.' }), Type.Null()]),
    ),
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    Overview: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the overview.' }), Type.Null()]),
    ),
    Severity: Type.Optional(LogLevelSchema),
    ShortOverview: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the short overview.' }), Type.Null()]),
    ),
    Type: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the type.' }), Type.Null()]),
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
  },
  { ref: 'ActivityLogEntry', additionalProperties: false },
)

export type ActivityLogEntry = Static<typeof ActivityLogEntrySchema>

export const ActivityLogEntryQueryResultSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Union([
        Type.Array(ActivityLogEntrySchema, { description: 'Gets or sets the items.' }),
        Type.Null(),
      ]),
    ),
    StartIndex: Type.Optional(
      Type.Integer({ description: 'The index of the first record in Items.' }),
    ),
    TotalRecordCount: Type.Optional(
      Type.Integer({ description: 'The total number of records available.' }),
    ),
  },
  { ref: 'ActivityLogEntryQueryResult', additionalProperties: false },
)

export type ActivityLogEntryQueryResult = Static<typeof ActivityLogEntryQueryResultSchema>

export const MediaPathInfoSchema = Type.Object(
  {
    NetworkPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'MediaPathInfo', additionalProperties: false },
)

export type MediaPathInfo = Static<typeof MediaPathInfoSchema>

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
    Limit: Type.Optional(Type.Integer({ description: 'Gets or sets the limit.' })),
    MinWidth: Type.Optional(Type.Integer({ description: 'Gets or sets the minimum width.' })),
    Type: Type.Optional(ImageTypeSchema),
  },
  { ref: 'ImageOption', additionalProperties: false },
)

export type ImageOption = Static<typeof ImageOptionSchema>

export const TypeOptionsSchema = Type.Object(
  {
    ImageFetcherOrder: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    ImageFetchers: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    ImageOptions: Type.Optional(Type.Union([Type.Array(ImageOptionSchema), Type.Null()])),
    MetadataFetcherOrder: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    MetadataFetchers: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    Type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'TypeOptions', additionalProperties: false },
)

export type TypeOptions = Static<typeof TypeOptionsSchema>

export const LibraryOptionsSchema = Type.Object(
  {
    AutomaticRefreshIntervalDays: Type.Optional(Type.Integer()),
    DisabledLocalMetadataReaders: Type.Optional(
      Type.Union([Type.Array(Type.String()), Type.Null()]),
    ),
    DisabledSubtitleFetchers: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    EnableAutomaticSeriesGrouping: Type.Optional(Type.Boolean()),
    EnableChapterImageExtraction: Type.Optional(Type.Boolean()),
    EnableEmbeddedEpisodeInfos: Type.Optional(Type.Boolean()),
    EnableEmbeddedTitles: Type.Optional(Type.Boolean()),
    EnableInternetProviders: Type.Optional(Type.Boolean()),
    EnablePhotos: Type.Optional(Type.Boolean()),
    EnableRealtimeMonitor: Type.Optional(Type.Boolean()),
    ExtractChapterImagesDuringLibraryScan: Type.Optional(Type.Boolean()),
    LocalMetadataReaderOrder: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    MetadataCountryCode: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the metadata country code.' }),
        Type.Null(),
      ]),
    ),
    MetadataSavers: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    PathInfos: Type.Optional(Type.Union([Type.Array(MediaPathInfoSchema), Type.Null()])),
    PreferredMetadataLanguage: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the preferred metadata language.' }),
        Type.Null(),
      ]),
    ),
    RequirePerfectSubtitleMatch: Type.Optional(Type.Boolean()),
    SaveLocalMetadata: Type.Optional(Type.Boolean()),
    SaveSubtitlesWithMedia: Type.Optional(Type.Boolean()),
    SeasonZeroDisplayName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    SkipSubtitlesIfAudioTrackMatches: Type.Optional(Type.Boolean()),
    SkipSubtitlesIfEmbeddedSubtitlesPresent: Type.Optional(Type.Boolean()),
    SubtitleDownloadLanguages: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    SubtitleFetcherOrder: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    TypeOptions: Type.Optional(Type.Union([Type.Array(TypeOptionsSchema), Type.Null()])),
  },
  { ref: 'LibraryOptions', additionalProperties: false },
)

export type LibraryOptions = Static<typeof LibraryOptionsSchema>

export const AddVirtualFolderDtoSchema = Type.Object(
  { LibraryOptions: Type.Optional(LibraryOptionsSchema) },
  {
    ref: 'AddVirtualFolderDto',
    additionalProperties: false,
    description: 'Add virtual folder dto.',
  },
)

export type AddVirtualFolderDto = Static<typeof AddVirtualFolderDtoSchema>

export const SongInfoSchema = Type.Object(
  {
    Album: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    AlbumArtists: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    Artists: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    IndexNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    IsAutomated: Type.Optional(Type.Boolean()),
    MetadataCountryCode: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the metadata country code.' }),
        Type.Null(),
      ]),
    ),
    MetadataLanguage: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the metadata language.' }),
        Type.Null(),
      ]),
    ),
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    ParentIndexNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Path: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the path.' }), Type.Null()]),
    ),
    PremiereDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    ProviderIds: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.String(), {
          description: 'Gets or sets the provider ids.',
        }),
        Type.Null(),
      ]),
    ),
    Year: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the year.' }), Type.Null()]),
    ),
  },
  { ref: 'SongInfo', additionalProperties: false },
)

export type SongInfo = Static<typeof SongInfoSchema>

export const AlbumInfoSchema = Type.Object(
  {
    AlbumArtists: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), { description: 'Gets or sets the album artist.' }),
        Type.Null(),
      ]),
    ),
    ArtistProviderIds: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.String(), {
          description: 'Gets or sets the artist provider ids.',
        }),
        Type.Null(),
      ]),
    ),
    IndexNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    IsAutomated: Type.Optional(Type.Boolean()),
    MetadataCountryCode: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the metadata country code.' }),
        Type.Null(),
      ]),
    ),
    MetadataLanguage: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the metadata language.' }),
        Type.Null(),
      ]),
    ),
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    ParentIndexNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Path: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the path.' }), Type.Null()]),
    ),
    PremiereDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    ProviderIds: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.String(), {
          description: 'Gets or sets the provider ids.',
        }),
        Type.Null(),
      ]),
    ),
    SongInfos: Type.Optional(Type.Union([Type.Array(SongInfoSchema), Type.Null()])),
    Year: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the year.' }), Type.Null()]),
    ),
  },
  { ref: 'AlbumInfo', additionalProperties: false },
)

export type AlbumInfo = Static<typeof AlbumInfoSchema>

export const AlbumInfoRemoteSearchQuerySchema = Type.Object(
  {
    IncludeDisabledProviders: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
    ItemId: Type.Optional(Type.String({ format: 'uuid' })),
    SearchInfo: Type.Optional(AlbumInfoSchema),
    SearchProviderName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Will only search within the given provider when set.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'AlbumInfoRemoteSearchQuery', additionalProperties: false },
)

export type AlbumInfoRemoteSearchQuery = Static<typeof AlbumInfoRemoteSearchQuerySchema>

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

export const NameGuidPairSchema = Type.Object(
  {
    Id: Type.Optional(Type.String({ format: 'uuid' })),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'NameGuidPair', additionalProperties: false },
)

export type NameGuidPair = Static<typeof NameGuidPairSchema>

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

export const ChannelTypeSchema = Type.Union([Type.Literal('TV'), Type.Literal('Radio')], {
  ref: 'ChannelType',
  description: 'Enum ChannelType.',
})

export type ChannelType = Static<typeof ChannelTypeSchema>

export const ChapterInfoSchema = Type.Object(
  {
    ImageDateModified: Type.Optional(Type.String({ format: 'date-time' })),
    ImagePath: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the image path.' }), Type.Null()]),
    ),
    ImageTag: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    StartPositionTicks: Type.Optional(
      Type.Integer({ description: 'Gets or sets the start position ticks.' }),
    ),
  },
  { ref: 'ChapterInfo', additionalProperties: false, description: 'Class ChapterInfo.' },
)

export type ChapterInfo = Static<typeof ChapterInfoSchema>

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

export const IsoTypeSchema = Type.Union([Type.Literal('Dvd'), Type.Literal('BluRay')], {
  ref: 'IsoType',
  description: 'Enum IsoType.',
})

export type IsoType = Static<typeof IsoTypeSchema>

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
    DeliveryUrl: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the delivery URL.' }), Type.Null()]),
    ),
    FileName: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the filename.' }), Type.Null()]),
    ),
    Index: Type.Optional(Type.Integer({ description: 'Gets or sets the index.' })),
    MimeType: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the MIME type.' }), Type.Null()]),
    ),
  },
  { ref: 'MediaAttachment', additionalProperties: false, description: 'Class MediaAttachment.' },
)

export type MediaAttachment = Static<typeof MediaAttachmentSchema>

export const SubtitleDeliveryMethodSchema = Type.Union(
  [Type.Literal('Encode'), Type.Literal('Embed'), Type.Literal('External'), Type.Literal('Hls')],
  { ref: 'SubtitleDeliveryMethod' },
)

export type SubtitleDeliveryMethod = Static<typeof SubtitleDeliveryMethodSchema>

export const MediaStreamTypeSchema = Type.Union(
  [
    Type.Literal('Audio'),
    Type.Literal('Video'),
    Type.Literal('Subtitle'),
    Type.Literal('EmbeddedImage'),
  ],
  { ref: 'MediaStreamType', description: 'Enum MediaStreamType.' },
)

export type MediaStreamType = Static<typeof MediaStreamTypeSchema>

export const MediaStreamSchema = Type.Object(
  {
    AspectRatio: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the aspect ratio.' }), Type.Null()]),
    ),
    AverageFrameRate: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Gets or sets the average frame rate.' }),
        Type.Null(),
      ]),
    ),
    BitDepth: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the bit depth.' }), Type.Null()]),
    ),
    BitRate: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the bit rate.' }), Type.Null()]),
    ),
    ChannelLayout: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the channel layout.' }), Type.Null()]),
    ),
    Channels: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the channels.' }), Type.Null()]),
    ),
    Codec: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the codec.' }), Type.Null()]),
    ),
    CodecTag: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the codec tag.' }), Type.Null()]),
    ),
    CodecTimeBase: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the codec time base.' }), Type.Null()]),
    ),
    ColorPrimaries: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the color primaries.' }), Type.Null()]),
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
    Comment: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the comment.' }), Type.Null()]),
    ),
    DeliveryMethod: Type.Optional(SubtitleDeliveryMethodSchema),
    DeliveryUrl: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the delivery URL.' }), Type.Null()]),
    ),
    DisplayTitle: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
    Height: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the height.' }), Type.Null()]),
    ),
    Index: Type.Optional(Type.Integer({ description: 'Gets or sets the index.' })),
    IsAVC: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    IsAnamorphic: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Gets a value indicating whether this instance is anamorphic.',
        }),
        Type.Null(),
      ]),
    ),
    IsDefault: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance is default.',
      }),
    ),
    IsExternal: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance is external.',
      }),
    ),
    IsExternalUrl: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Gets or sets a value indicating whether this instance is external URL.',
        }),
        Type.Null(),
      ]),
    ),
    IsForced: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance is forced.',
      }),
    ),
    IsInterlaced: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance is interlaced.',
      }),
    ),
    IsTextSubtitleStream: Type.Optional(Type.Boolean({ readOnly: true })),
    Language: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the language.' }), Type.Null()]),
    ),
    Level: Type.Optional(
      Type.Union([Type.Number({ description: 'Gets or sets the level.' }), Type.Null()]),
    ),
    NalLengthSize: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PacketLength: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the length of the packet.' }),
        Type.Null(),
      ]),
    ),
    Path: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the filename.' }), Type.Null()]),
    ),
    PixelFormat: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the pixel format.' }), Type.Null()]),
    ),
    Profile: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the profile.' }), Type.Null()]),
    ),
    RealFrameRate: Type.Optional(
      Type.Union([Type.Number({ description: 'Gets or sets the real frame rate.' }), Type.Null()]),
    ),
    RefFrames: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the reference frames.' }),
        Type.Null(),
      ]),
    ),
    SampleRate: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the sample rate.' }), Type.Null()]),
    ),
    Score: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the score.' }), Type.Null()]),
    ),
    SupportsExternalStream: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether [supports external stream].',
      }),
    ),
    TimeBase: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the time base.' }), Type.Null()]),
    ),
    Title: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the title.' }), Type.Null()]),
    ),
    Type: Type.Optional(MediaStreamTypeSchema),
    VideoRange: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the video range.', readOnly: true }),
        Type.Null(),
      ]),
    ),
    Width: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the width.' }), Type.Null()]),
    ),
    localizedDefault: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    localizedForced: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    localizedUndefined: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'MediaStream', additionalProperties: false, description: 'Class MediaStream.' },
)

export type MediaStream = Static<typeof MediaStreamSchema>

export const TransportStreamTimestampSchema = Type.Union(
  [Type.Literal('None'), Type.Literal('Zero'), Type.Literal('Valid')],
  { ref: 'TransportStreamTimestamp' },
)

export type TransportStreamTimestamp = Static<typeof TransportStreamTimestampSchema>

export const MediaSourceTypeSchema = Type.Union(
  [Type.Literal('Default'), Type.Literal('Grouping'), Type.Literal('Placeholder')],
  { ref: 'MediaSourceType' },
)

export type MediaSourceType = Static<typeof MediaSourceTypeSchema>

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

export const VideoTypeSchema = Type.Union(
  [Type.Literal('VideoFile'), Type.Literal('Iso'), Type.Literal('Dvd'), Type.Literal('BluRay')],
  { ref: 'VideoType', description: 'Enum VideoType.' },
)

export type VideoType = Static<typeof VideoTypeSchema>

export const MediaSourceInfoSchema = Type.Object(
  {
    AnalyzeDurationMs: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Bitrate: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    BufferMs: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Container: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    DefaultAudioStreamIndex: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    DefaultSubtitleStreamIndex: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ETag: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    EncoderPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    EncoderProtocol: Type.Optional(MediaProtocolSchema),
    Formats: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    GenPtsInput: Type.Optional(Type.Boolean()),
    Id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    IgnoreDts: Type.Optional(Type.Boolean()),
    IgnoreIndex: Type.Optional(Type.Boolean()),
    IsInfiniteStream: Type.Optional(Type.Boolean()),
    IsRemote: Type.Optional(
      Type.Boolean({ description: 'Differentiate internet url vs local network.' }),
    ),
    IsoType: Type.Optional(IsoTypeSchema),
    LiveStreamId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    MediaAttachments: Type.Optional(Type.Union([Type.Array(MediaAttachmentSchema), Type.Null()])),
    MediaStreams: Type.Optional(Type.Union([Type.Array(MediaStreamSchema), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    OpenToken: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Protocol: Type.Optional(MediaProtocolSchema),
    ReadAtNativeFramerate: Type.Optional(Type.Boolean()),
    RequiredHttpHeaders: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.String()), Type.Null()]),
    ),
    RequiresClosing: Type.Optional(Type.Boolean()),
    RequiresLooping: Type.Optional(Type.Boolean()),
    RequiresOpening: Type.Optional(Type.Boolean()),
    RunTimeTicks: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Size: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    SupportsDirectPlay: Type.Optional(Type.Boolean()),
    SupportsDirectStream: Type.Optional(Type.Boolean()),
    SupportsProbing: Type.Optional(Type.Boolean()),
    SupportsTranscoding: Type.Optional(Type.Boolean()),
    Timestamp: Type.Optional(TransportStreamTimestampSchema),
    TranscodingContainer: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TranscodingSubProtocol: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TranscodingUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Type: Type.Optional(MediaSourceTypeSchema),
    Video3DFormat: Type.Optional(Video3DFormatSchema),
    VideoType: Type.Optional(VideoTypeSchema),
  },
  { ref: 'MediaSourceInfo', additionalProperties: false },
)

export type MediaSourceInfo = Static<typeof MediaSourceInfoSchema>

export const BaseItemPersonSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the identifier.' }), Type.Null()]),
    ),
    ImageBlurHashes: Type.Optional(
      Type.Union([
        Type.Object(
          {
            Art: Type.Optional(Type.Record(Type.String(), Type.String())),
            Backdrop: Type.Optional(Type.Record(Type.String(), Type.String())),
            Banner: Type.Optional(Type.Record(Type.String(), Type.String())),
            Box: Type.Optional(Type.Record(Type.String(), Type.String())),
            BoxRear: Type.Optional(Type.Record(Type.String(), Type.String())),
            Chapter: Type.Optional(Type.Record(Type.String(), Type.String())),
            Disc: Type.Optional(Type.Record(Type.String(), Type.String())),
            Logo: Type.Optional(Type.Record(Type.String(), Type.String())),
            Menu: Type.Optional(Type.Record(Type.String(), Type.String())),
            Primary: Type.Optional(Type.Record(Type.String(), Type.String())),
            Profile: Type.Optional(Type.Record(Type.String(), Type.String())),
            Screenshot: Type.Optional(Type.Record(Type.String(), Type.String())),
            Thumb: Type.Optional(Type.Record(Type.String(), Type.String())),
          },
          { description: 'Gets or sets the primary image blurhash.' },
        ),
        Type.Null(),
      ]),
    ),
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    PrimaryImageTag: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the primary image tag.' }),
        Type.Null(),
      ]),
    ),
    Role: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the role.' }), Type.Null()]),
    ),
    Type: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the type.' }), Type.Null()]),
    ),
  },
  {
    ref: 'BaseItemPerson',
    additionalProperties: false,
    description: 'This is used by the api to get information about a Person within a BaseItem.',
  },
)

export type BaseItemPerson = Static<typeof BaseItemPersonSchema>

export const PlayAccessSchema = Type.Union([Type.Literal('Full'), Type.Literal('None')], {
  ref: 'PlayAccess',
})

export type PlayAccess = Static<typeof PlayAccessSchema>

export const MediaUrlSchema = Type.Object(
  {
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'MediaUrl', additionalProperties: false },
)

export type MediaUrl = Static<typeof MediaUrlSchema>

export const UserItemDataDtoSchema = Type.Object(
  {
    IsFavorite: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance is favorite.',
      }),
    ),
    ItemId: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the item identifier.' }), Type.Null()]),
    ),
    Key: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the key.' }), Type.Null()]),
    ),
    LastPlayedDate: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'Gets or sets the last played date.' }),
        Type.Null(),
      ]),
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
    PlayCount: Type.Optional(Type.Integer({ description: 'Gets or sets the play count.' })),
    PlaybackPositionTicks: Type.Optional(
      Type.Integer({ description: 'Gets or sets the playback position ticks.' }),
    ),
    Played: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether this MediaBrowser.Model.Dto.UserItemDataDto is played.',
      }),
    ),
    PlayedPercentage: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Gets or sets the played percentage.' }),
        Type.Null(),
      ]),
    ),
    Rating: Type.Optional(
      Type.Union([Type.Number({ description: 'Gets or sets the rating.' }), Type.Null()]),
    ),
    UnplayedItemCount: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the unplayed item count.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'UserItemDataDto', additionalProperties: false, description: 'Class UserItemDataDto.' },
)

export type UserItemDataDto = Static<typeof UserItemDataDtoSchema>

export const BaseItemDtoSchema = Type.Cyclic(
  {
    BaseItemDtoSchema: Type.Object(
      {
        AirDays: Type.Optional(
          Type.Union([
            Type.Array(DayOfWeekSchema, { description: 'Gets or sets the air days.' }),
            Type.Null(),
          ]),
        ),
        AirTime: Type.Optional(
          Type.Union([Type.String({ description: 'Gets or sets the air time.' }), Type.Null()]),
        ),
        AirsAfterSeasonNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
        AirsBeforeEpisodeNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
        AirsBeforeSeasonNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
        Album: Type.Optional(
          Type.Union([Type.String({ description: 'Gets or sets the album.' }), Type.Null()]),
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
        AlbumCount: Type.Optional(
          Type.Union([Type.Integer({ description: 'Gets or sets the album count.' }), Type.Null()]),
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
        Altitude: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
        Aperture: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
        ArtistCount: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
        ArtistItems: Type.Optional(
          Type.Union([
            Type.Array(NameGuidPairSchema, { description: 'Gets or sets the artist items.' }),
            Type.Null(),
          ]),
        ),
        Artists: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), { description: 'Gets or sets the artists.' }),
            Type.Null(),
          ]),
        ),
        AspectRatio: Type.Optional(
          Type.Union([Type.String({ description: 'Gets or sets the aspect ratio.' }), Type.Null()]),
        ),
        Audio: Type.Optional(ProgramAudioSchema),
        BackdropImageTags: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), { description: 'Gets or sets the backdrop image tags.' }),
            Type.Null(),
          ]),
        ),
        CameraMake: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        CameraModel: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        CanDelete: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
        CanDownload: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
        ChannelId: Type.Optional(
          Type.Union([
            Type.String({ format: 'uuid', description: 'Gets or sets the channel identifier.' }),
            Type.Null(),
          ]),
        ),
        ChannelName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        ChannelNumber: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        ChannelPrimaryImageTag: Type.Optional(
          Type.Union([
            Type.String({ description: 'Gets or sets the channel primary image tag.' }),
            Type.Null(),
          ]),
        ),
        ChannelType: Type.Optional(ChannelTypeSchema),
        Chapters: Type.Optional(
          Type.Union([
            Type.Array(ChapterInfoSchema, { description: 'Gets or sets the chapters.' }),
            Type.Null(),
          ]),
        ),
        ChildCount: Type.Optional(
          Type.Union([Type.Integer({ description: 'Gets or sets the child count.' }), Type.Null()]),
        ),
        CollectionType: Type.Optional(
          Type.Union([
            Type.String({ description: 'Gets or sets the type of the collection.' }),
            Type.Null(),
          ]),
        ),
        CommunityRating: Type.Optional(
          Type.Union([
            Type.Number({ description: 'Gets or sets the community rating.' }),
            Type.Null(),
          ]),
        ),
        CompletionPercentage: Type.Optional(
          Type.Union([
            Type.Number({ description: 'Gets or sets the completion percentage.' }),
            Type.Null(),
          ]),
        ),
        Container: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        CriticRating: Type.Optional(
          Type.Union([
            Type.Number({ description: 'Gets or sets the critic rating.' }),
            Type.Null(),
          ]),
        ),
        CumulativeRunTimeTicks: Type.Optional(
          Type.Union([
            Type.Integer({ description: 'Gets or sets the cumulative run time ticks.' }),
            Type.Null(),
          ]),
        ),
        CurrentProgram: Type.Optional(Type.Ref('BaseItemDtoSchema')),
        CustomRating: Type.Optional(
          Type.Union([
            Type.String({ description: 'Gets or sets the custom rating.' }),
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
        DisplayOrder: Type.Optional(
          Type.Union([
            Type.String({ description: 'Gets or sets the display order.' }),
            Type.Null(),
          ]),
        ),
        DisplayPreferencesId: Type.Optional(
          Type.Union([
            Type.String({ description: 'Gets or sets the display preferences id.' }),
            Type.Null(),
          ]),
        ),
        EnableMediaSourceDisplay: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
        EndDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', description: 'Gets or sets the end date.' }),
            Type.Null(),
          ]),
        ),
        EpisodeCount: Type.Optional(
          Type.Union([
            Type.Integer({ description: 'Gets or sets the episode count.' }),
            Type.Null(),
          ]),
        ),
        EpisodeTitle: Type.Optional(
          Type.Union([
            Type.String({ description: 'Gets or sets the episode title.' }),
            Type.Null(),
          ]),
        ),
        Etag: Type.Optional(
          Type.Union([Type.String({ description: 'Gets or sets the etag.' }), Type.Null()]),
        ),
        ExposureTime: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
        ExternalUrls: Type.Optional(
          Type.Union([
            Type.Array(ExternalUrlSchema, { description: 'Gets or sets the external urls.' }),
            Type.Null(),
          ]),
        ),
        ExtraType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        FocalLength: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
        ForcedSortName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        GenreItems: Type.Optional(Type.Union([Type.Array(NameGuidPairSchema), Type.Null()])),
        Genres: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), { description: 'Gets or sets the genres.' }),
            Type.Null(),
          ]),
        ),
        HasSubtitles: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
        Height: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
        Id: Type.Optional(Type.String({ format: 'uuid', description: 'Gets or sets the id.' })),
        ImageBlurHashes: Type.Optional(
          Type.Union([
            Type.Object(
              {
                Art: Type.Optional(Type.Record(Type.String(), Type.String())),
                Backdrop: Type.Optional(Type.Record(Type.String(), Type.String())),
                Banner: Type.Optional(Type.Record(Type.String(), Type.String())),
                Box: Type.Optional(Type.Record(Type.String(), Type.String())),
                BoxRear: Type.Optional(Type.Record(Type.String(), Type.String())),
                Chapter: Type.Optional(Type.Record(Type.String(), Type.String())),
                Disc: Type.Optional(Type.Record(Type.String(), Type.String())),
                Logo: Type.Optional(Type.Record(Type.String(), Type.String())),
                Menu: Type.Optional(Type.Record(Type.String(), Type.String())),
                Primary: Type.Optional(Type.Record(Type.String(), Type.String())),
                Profile: Type.Optional(Type.Record(Type.String(), Type.String())),
                Screenshot: Type.Optional(Type.Record(Type.String(), Type.String())),
                Thumb: Type.Optional(Type.Record(Type.String(), Type.String())),
              },
              {
                description:
                  'Gets or sets the blurhashes for the image tags.\r\nMaps image type to dictionary mapping image tag to blurhash value.',
              },
            ),
            Type.Null(),
          ]),
        ),
        ImageOrientation: Type.Optional(ImageOrientationSchema),
        ImageTags: Type.Optional(
          Type.Union([
            Type.Record(Type.String(), Type.String(), {
              description: 'Gets or sets the image tags.',
            }),
            Type.Null(),
          ]),
        ),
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
        IsFolder: Type.Optional(
          Type.Union([
            Type.Boolean({
              description: 'Gets or sets a value indicating whether this instance is folder.',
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
        IsKids: Type.Optional(
          Type.Union([
            Type.Boolean({
              description: 'Gets or sets a value indicating whether this instance is kids.',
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
        IsMovie: Type.Optional(
          Type.Union([
            Type.Boolean({
              description: 'Gets or sets a value indicating whether this instance is movie.',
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
        IsPlaceHolder: Type.Optional(
          Type.Union([
            Type.Boolean({
              description: 'Gets or sets a value indicating whether this instance is place holder.',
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
        IsRepeat: Type.Optional(
          Type.Union([
            Type.Boolean({
              description: 'Gets or sets a value indicating whether this instance is repeat.',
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
        IsSports: Type.Optional(
          Type.Union([
            Type.Boolean({
              description: 'Gets or sets a value indicating whether this instance is sports.',
            }),
            Type.Null(),
          ]),
        ),
        IsoSpeedRating: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
        IsoType: Type.Optional(IsoTypeSchema),
        Latitude: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
        LocalTrailerCount: Type.Optional(
          Type.Union([
            Type.Integer({ description: 'Gets or sets the local trailer count.' }),
            Type.Null(),
          ]),
        ),
        LocationType: Type.Optional(LocationTypeSchema),
        LockData: Type.Optional(
          Type.Union([
            Type.Boolean({
              description: 'Gets or sets a value indicating whether [enable internet providers].',
            }),
            Type.Null(),
          ]),
        ),
        LockedFields: Type.Optional(
          Type.Union([
            Type.Array(MetadataFieldSchema, { description: 'Gets or sets the locked fields.' }),
            Type.Null(),
          ]),
        ),
        Longitude: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
        MediaSourceCount: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
        MediaSources: Type.Optional(
          Type.Union([
            Type.Array(MediaSourceInfoSchema, { description: 'Gets or sets the media versions.' }),
            Type.Null(),
          ]),
        ),
        MediaStreams: Type.Optional(
          Type.Union([
            Type.Array(MediaStreamSchema, { description: 'Gets or sets the media streams.' }),
            Type.Null(),
          ]),
        ),
        MediaType: Type.Optional(
          Type.Union([
            Type.String({ description: 'Gets or sets the type of the media.' }),
            Type.Null(),
          ]),
        ),
        MovieCount: Type.Optional(
          Type.Union([Type.Integer({ description: 'Gets or sets the movie count.' }), Type.Null()]),
        ),
        MusicVideoCount: Type.Optional(
          Type.Union([
            Type.Integer({ description: 'Gets or sets the music video count.' }),
            Type.Null(),
          ]),
        ),
        Name: Type.Optional(
          Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
        ),
        Number: Type.Optional(
          Type.Union([Type.String({ description: 'Gets or sets the number.' }), Type.Null()]),
        ),
        OfficialRating: Type.Optional(
          Type.Union([
            Type.String({ description: 'Gets or sets the official rating.' }),
            Type.Null(),
          ]),
        ),
        OriginalTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        Overview: Type.Optional(
          Type.Union([Type.String({ description: 'Gets or sets the overview.' }), Type.Null()]),
        ),
        ParentArtImageTag: Type.Optional(
          Type.Union([
            Type.String({ description: 'Gets or sets the parent art image tag.' }),
            Type.Null(),
          ]),
        ),
        ParentArtItemId: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'If the item does not have a art, this will hold the Id of the Parent that has one.',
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
        ParentBackdropItemId: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'If the item does not have any backdrops, this will hold the Id of the Parent that has one.',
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
        ParentIndexNumber: Type.Optional(
          Type.Union([
            Type.Integer({ description: 'Gets or sets the parent index number.' }),
            Type.Null(),
          ]),
        ),
        ParentLogoImageTag: Type.Optional(
          Type.Union([
            Type.String({ description: 'Gets or sets the parent logo image tag.' }),
            Type.Null(),
          ]),
        ),
        ParentLogoItemId: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'If the item does not have a logo, this will hold the Id of the Parent that has one.',
            }),
            Type.Null(),
          ]),
        ),
        ParentPrimaryImageItemId: Type.Optional(
          Type.Union([
            Type.String({ description: 'Gets or sets the parent primary image item identifier.' }),
            Type.Null(),
          ]),
        ),
        ParentPrimaryImageTag: Type.Optional(
          Type.Union([
            Type.String({ description: 'Gets or sets the parent primary image tag.' }),
            Type.Null(),
          ]),
        ),
        ParentThumbImageTag: Type.Optional(
          Type.Union([
            Type.String({ description: 'Gets or sets the parent thumb image tag.' }),
            Type.Null(),
          ]),
        ),
        ParentThumbItemId: Type.Optional(
          Type.Union([
            Type.String({ description: 'Gets or sets the parent thumb item id.' }),
            Type.Null(),
          ]),
        ),
        PartCount: Type.Optional(
          Type.Union([Type.Integer({ description: 'Gets or sets the part count.' }), Type.Null()]),
        ),
        Path: Type.Optional(
          Type.Union([Type.String({ description: 'Gets or sets the path.' }), Type.Null()]),
        ),
        People: Type.Optional(
          Type.Union([
            Type.Array(BaseItemPersonSchema, { description: 'Gets or sets the people.' }),
            Type.Null(),
          ]),
        ),
        PlayAccess: Type.Optional(PlayAccessSchema),
        PlaylistItemId: Type.Optional(
          Type.Union([
            Type.String({ description: 'Gets or sets the playlist item identifier.' }),
            Type.Null(),
          ]),
        ),
        PreferredMetadataCountryCode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        PreferredMetadataLanguage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        PremiereDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', description: 'Gets or sets the premiere date.' }),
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
        ProductionLocations: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
        ProductionYear: Type.Optional(
          Type.Union([
            Type.Integer({ description: 'Gets or sets the production year.' }),
            Type.Null(),
          ]),
        ),
        ProgramCount: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
        ProgramId: Type.Optional(
          Type.Union([
            Type.String({ description: 'Gets or sets the program identifier.' }),
            Type.Null(),
          ]),
        ),
        ProviderIds: Type.Optional(
          Type.Union([
            Type.Record(Type.String(), Type.String(), {
              description: 'Gets or sets the provider ids.',
            }),
            Type.Null(),
          ]),
        ),
        RecursiveItemCount: Type.Optional(
          Type.Union([
            Type.Integer({ description: 'Gets or sets the recursive item count.' }),
            Type.Null(),
          ]),
        ),
        RemoteTrailers: Type.Optional(
          Type.Union([
            Type.Array(MediaUrlSchema, { description: 'Gets or sets the trailer urls.' }),
            Type.Null(),
          ]),
        ),
        RunTimeTicks: Type.Optional(
          Type.Union([
            Type.Integer({ description: 'Gets or sets the run time ticks.' }),
            Type.Null(),
          ]),
        ),
        ScreenshotImageTags: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), { description: 'Gets or sets the screenshot image tags.' }),
            Type.Null(),
          ]),
        ),
        SeasonId: Type.Optional(
          Type.Union([
            Type.String({ format: 'uuid', description: 'Gets or sets the season identifier.' }),
            Type.Null(),
          ]),
        ),
        SeasonName: Type.Optional(
          Type.Union([
            Type.String({ description: 'Gets or sets the name of the season.' }),
            Type.Null(),
          ]),
        ),
        SeriesCount: Type.Optional(
          Type.Union([
            Type.Integer({ description: 'Gets or sets the series count.' }),
            Type.Null(),
          ]),
        ),
        SeriesId: Type.Optional(
          Type.Union([
            Type.String({ format: 'uuid', description: 'Gets or sets the series id.' }),
            Type.Null(),
          ]),
        ),
        SeriesName: Type.Optional(
          Type.Union([
            Type.String({ description: 'Gets or sets the name of the series.' }),
            Type.Null(),
          ]),
        ),
        SeriesPrimaryImageTag: Type.Optional(
          Type.Union([
            Type.String({ description: 'Gets or sets the series primary image tag.' }),
            Type.Null(),
          ]),
        ),
        SeriesStudio: Type.Optional(
          Type.Union([
            Type.String({ description: 'Gets or sets the series studio.' }),
            Type.Null(),
          ]),
        ),
        SeriesThumbImageTag: Type.Optional(
          Type.Union([
            Type.String({ description: 'Gets or sets the series thumb image tag.' }),
            Type.Null(),
          ]),
        ),
        SeriesTimerId: Type.Optional(
          Type.Union([
            Type.String({ description: 'Gets or sets the series timer identifier.' }),
            Type.Null(),
          ]),
        ),
        ServerId: Type.Optional(
          Type.Union([
            Type.String({ description: 'Gets or sets the server identifier.' }),
            Type.Null(),
          ]),
        ),
        ShutterSpeed: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
        Software: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        SongCount: Type.Optional(
          Type.Union([Type.Integer({ description: 'Gets or sets the song count.' }), Type.Null()]),
        ),
        SortName: Type.Optional(
          Type.Union([
            Type.String({ description: 'Gets or sets the name of the sort.' }),
            Type.Null(),
          ]),
        ),
        SourceType: Type.Optional(
          Type.Union([
            Type.String({ description: 'Gets or sets the type of the source.' }),
            Type.Null(),
          ]),
        ),
        SpecialFeatureCount: Type.Optional(
          Type.Union([
            Type.Integer({ description: 'Gets or sets the special feature count.' }),
            Type.Null(),
          ]),
        ),
        StartDate: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description: 'The start date of the recording, in UTC.',
            }),
            Type.Null(),
          ]),
        ),
        Status: Type.Optional(
          Type.Union([Type.String({ description: 'Gets or sets the status.' }), Type.Null()]),
        ),
        Studios: Type.Optional(
          Type.Union([
            Type.Array(NameGuidPairSchema, { description: 'Gets or sets the studios.' }),
            Type.Null(),
          ]),
        ),
        SupportsSync: Type.Optional(
          Type.Union([
            Type.Boolean({
              description: 'Gets or sets a value indicating whether [supports synchronize].',
            }),
            Type.Null(),
          ]),
        ),
        Taglines: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), { description: 'Gets or sets the taglines.' }),
            Type.Null(),
          ]),
        ),
        Tags: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), { description: 'Gets or sets the tags.' }),
            Type.Null(),
          ]),
        ),
        TimerId: Type.Optional(
          Type.Union([
            Type.String({ description: 'Gets or sets the timer identifier.' }),
            Type.Null(),
          ]),
        ),
        TrailerCount: Type.Optional(
          Type.Union([
            Type.Integer({ description: 'Gets or sets the trailer count.' }),
            Type.Null(),
          ]),
        ),
        Type: Type.Optional(
          Type.Union([Type.String({ description: 'Gets or sets the type.' }), Type.Null()]),
        ),
        UserData: Type.Optional(UserItemDataDtoSchema),
        Video3DFormat: Type.Optional(Video3DFormatSchema),
        VideoType: Type.Optional(VideoTypeSchema),
        Width: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
      },
      {
        additionalProperties: false,
        description:
          'This is strictly used as a data transfer object from the api layer.\r\nThis holds information about a BaseItem in a format that is convenient for the client.',
      },
    ),
  },
  'BaseItemDtoSchema',
  { ref: 'BaseItemDto' },
)

export type BaseItemDto = Static<typeof BaseItemDtoSchema>

export const ThemeMediaResultSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Union([
        Type.Array(BaseItemDtoSchema, { description: 'Gets or sets the items.' }),
        Type.Null(),
      ]),
    ),
    OwnerId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the owner id.' }),
    ),
    StartIndex: Type.Optional(
      Type.Integer({ description: 'The index of the first record in Items.' }),
    ),
    TotalRecordCount: Type.Optional(
      Type.Integer({ description: 'The total number of records available.' }),
    ),
  },
  { ref: 'ThemeMediaResult', additionalProperties: false, description: 'Class ThemeMediaResult.' },
)

export type ThemeMediaResult = Static<typeof ThemeMediaResultSchema>

export const AllThemeMediaResultSchema = Type.Object(
  {
    SoundtrackSongsResult: Type.Optional(ThemeMediaResultSchema),
    ThemeSongsResult: Type.Optional(ThemeMediaResultSchema),
    ThemeVideosResult: Type.Optional(ThemeMediaResultSchema),
  },
  { ref: 'AllThemeMediaResult', additionalProperties: false },
)

export type AllThemeMediaResult = Static<typeof AllThemeMediaResultSchema>

export const ArchitectureSchema = Type.Union(
  [
    Type.Literal('X86'),
    Type.Literal('X64'),
    Type.Literal('Arm'),
    Type.Literal('Arm64'),
    Type.Literal('Wasm'),
  ],
  { ref: 'Architecture' },
)

export type Architecture = Static<typeof ArchitectureSchema>

export const ArtistInfoSchema = Type.Object(
  {
    IndexNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    IsAutomated: Type.Optional(Type.Boolean()),
    MetadataCountryCode: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the metadata country code.' }),
        Type.Null(),
      ]),
    ),
    MetadataLanguage: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the metadata language.' }),
        Type.Null(),
      ]),
    ),
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    ParentIndexNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Path: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the path.' }), Type.Null()]),
    ),
    PremiereDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    ProviderIds: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.String(), {
          description: 'Gets or sets the provider ids.',
        }),
        Type.Null(),
      ]),
    ),
    SongInfos: Type.Optional(Type.Union([Type.Array(SongInfoSchema), Type.Null()])),
    Year: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the year.' }), Type.Null()]),
    ),
  },
  { ref: 'ArtistInfo', additionalProperties: false },
)

export type ArtistInfo = Static<typeof ArtistInfoSchema>

export const ArtistInfoRemoteSearchQuerySchema = Type.Object(
  {
    IncludeDisabledProviders: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
    ItemId: Type.Optional(Type.String({ format: 'uuid' })),
    SearchInfo: Type.Optional(ArtistInfoSchema),
    SearchProviderName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Will only search within the given provider when set.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ArtistInfoRemoteSearchQuery', additionalProperties: false },
)

export type ArtistInfoRemoteSearchQuery = Static<typeof ArtistInfoRemoteSearchQuerySchema>

export const AuthenticateUserByNameSchema = Type.Object(
  {
    Password: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the sha1-hashed password.' }),
        Type.Null(),
      ]),
    ),
    Pw: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the plain text password.' }),
        Type.Null(),
      ]),
    ),
    Username: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the username.' }), Type.Null()]),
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
    AccessToken: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the access token.' }), Type.Null()]),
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
    DateCreated: Type.Optional(
      Type.String({ format: 'date-time', description: 'Gets or sets the date created.' }),
    ),
    DateLastActivity: Type.Optional(Type.String({ format: 'date-time' })),
    DateRevoked: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'Gets or sets the date revoked.' }),
        Type.Null(),
      ]),
    ),
    DeviceId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the device identifier.' }),
        Type.Null(),
      ]),
    ),
    DeviceName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the name of the device.' }),
        Type.Null(),
      ]),
    ),
    Id: Type.Optional(Type.Integer({ description: 'Gets or sets the identifier.' })),
    IsActive: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance is active.',
      }),
    ),
    UserId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the user identifier.' }),
    ),
    UserName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'AuthenticationInfo', additionalProperties: false },
)

export type AuthenticationInfo = Static<typeof AuthenticationInfoSchema>

export const AuthenticationInfoQueryResultSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Union([
        Type.Array(AuthenticationInfoSchema, { description: 'Gets or sets the items.' }),
        Type.Null(),
      ]),
    ),
    StartIndex: Type.Optional(
      Type.Integer({ description: 'The index of the first record in Items.' }),
    ),
    TotalRecordCount: Type.Optional(
      Type.Integer({ description: 'The total number of records available.' }),
    ),
  },
  { ref: 'AuthenticationInfoQueryResult', additionalProperties: false },
)

export type AuthenticationInfoQueryResult = Static<typeof AuthenticationInfoQueryResultSchema>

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
  ],
  { ref: 'ProfileConditionValue' },
)

export type ProfileConditionValue = Static<typeof ProfileConditionValueSchema>

export const ProfileConditionSchema = Type.Object(
  {
    Condition: Type.Optional(ProfileConditionTypeSchema),
    IsRequired: Type.Optional(Type.Boolean()),
    Property: Type.Optional(ProfileConditionValueSchema),
    Value: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ProfileCondition', additionalProperties: false },
)

export type ProfileCondition = Static<typeof ProfileConditionSchema>

export const CodecTypeSchema = Type.Union(
  [Type.Literal('Video'), Type.Literal('VideoAudio'), Type.Literal('Audio')],
  { ref: 'CodecType' },
)

export type CodecType = Static<typeof CodecTypeSchema>

export const CodecProfileSchema = Type.Object(
  {
    ApplyConditions: Type.Optional(Type.Union([Type.Array(ProfileConditionSchema), Type.Null()])),
    Codec: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Conditions: Type.Optional(Type.Union([Type.Array(ProfileConditionSchema), Type.Null()])),
    Container: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Type: Type.Optional(CodecTypeSchema),
  },
  { ref: 'CodecProfile', additionalProperties: false },
)

export type CodecProfile = Static<typeof CodecProfileSchema>

export const DlnaProfileTypeSchema = Type.Union(
  [Type.Literal('Audio'), Type.Literal('Video'), Type.Literal('Photo')],
  { ref: 'DlnaProfileType' },
)

export type DlnaProfileType = Static<typeof DlnaProfileTypeSchema>

export const ContainerProfileSchema = Type.Object(
  {
    Conditions: Type.Optional(Type.Union([Type.Array(ProfileConditionSchema), Type.Null()])),
    Container: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Type: Type.Optional(DlnaProfileTypeSchema),
  },
  { ref: 'ContainerProfile', additionalProperties: false },
)

export type ContainerProfile = Static<typeof ContainerProfileSchema>

export const DirectPlayProfileSchema = Type.Object(
  {
    AudioCodec: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Container: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Type: Type.Optional(DlnaProfileTypeSchema),
    VideoCodec: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'DirectPlayProfile', additionalProperties: false },
)

export type DirectPlayProfile = Static<typeof DirectPlayProfileSchema>

export const HeaderMatchTypeSchema = Type.Union(
  [Type.Literal('Equals'), Type.Literal('Regex'), Type.Literal('Substring')],
  { ref: 'HeaderMatchType' },
)

export type HeaderMatchType = Static<typeof HeaderMatchTypeSchema>

export const HttpHeaderInfoSchema = Type.Object(
  {
    Match: Type.Optional(HeaderMatchTypeSchema),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Value: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'HttpHeaderInfo', additionalProperties: false },
)

export type HttpHeaderInfo = Static<typeof HttpHeaderInfoSchema>

export const DeviceIdentificationSchema = Type.Object(
  {
    FriendlyName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the name of the friendly.' }),
        Type.Null(),
      ]),
    ),
    Headers: Type.Optional(
      Type.Union([
        Type.Array(HttpHeaderInfoSchema, { description: 'Gets or sets the headers.' }),
        Type.Null(),
      ]),
    ),
    Manufacturer: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the manufacturer.' }), Type.Null()]),
    ),
    ManufacturerUrl: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the manufacturer URL.' }), Type.Null()]),
    ),
    ModelDescription: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the model description.' }),
        Type.Null(),
      ]),
    ),
    ModelName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the name of the model.' }),
        Type.Null(),
      ]),
    ),
    ModelNumber: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the model number.' }), Type.Null()]),
    ),
    ModelUrl: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the model URL.' }), Type.Null()]),
    ),
    SerialNumber: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the serial number.' }), Type.Null()]),
    ),
  },
  { ref: 'DeviceIdentification', additionalProperties: false },
)

export type DeviceIdentification = Static<typeof DeviceIdentificationSchema>

export const ResponseProfileSchema = Type.Object(
  {
    AudioCodec: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Conditions: Type.Optional(Type.Union([Type.Array(ProfileConditionSchema), Type.Null()])),
    Container: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    MimeType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    OrgPn: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Type: Type.Optional(DlnaProfileTypeSchema),
    VideoCodec: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ResponseProfile', additionalProperties: false },
)

export type ResponseProfile = Static<typeof ResponseProfileSchema>

export const SubtitleProfileSchema = Type.Object(
  {
    Container: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    DidlMode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Format: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Language: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Method: Type.Optional(SubtitleDeliveryMethodSchema),
  },
  { ref: 'SubtitleProfile', additionalProperties: false },
)

export type SubtitleProfile = Static<typeof SubtitleProfileSchema>

export const EncodingContextSchema = Type.Union(
  [Type.Literal('Streaming'), Type.Literal('Static')],
  { ref: 'EncodingContext' },
)

export type EncodingContext = Static<typeof EncodingContextSchema>

export const TranscodeSeekInfoSchema = Type.Union([Type.Literal('Auto'), Type.Literal('Bytes')], {
  ref: 'TranscodeSeekInfo',
})

export type TranscodeSeekInfo = Static<typeof TranscodeSeekInfoSchema>

export const TranscodingProfileSchema = Type.Object(
  {
    AudioCodec: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    BreakOnNonKeyFrames: Type.Optional(Type.Boolean()),
    Container: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Context: Type.Optional(EncodingContextSchema),
    CopyTimestamps: Type.Optional(Type.Boolean()),
    EnableMpegtsM2TsMode: Type.Optional(Type.Boolean()),
    EnableSubtitlesInManifest: Type.Optional(Type.Boolean()),
    EstimateContentLength: Type.Optional(Type.Boolean()),
    MaxAudioChannels: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    MinSegments: Type.Optional(Type.Integer()),
    Protocol: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    SegmentLength: Type.Optional(Type.Integer()),
    TranscodeSeekInfo: Type.Optional(TranscodeSeekInfoSchema),
    Type: Type.Optional(DlnaProfileTypeSchema),
    VideoCodec: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'TranscodingProfile', additionalProperties: false },
)

export type TranscodingProfile = Static<typeof TranscodingProfileSchema>

export const XmlAttributeSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the name of the attribute.' }),
        Type.Null(),
      ]),
    ),
    Value: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the value of the attribute.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'XmlAttribute',
    additionalProperties: false,
    description: 'Defines the MediaBrowser.Model.Dlna.XmlAttribute.',
  },
)

export type XmlAttribute = Static<typeof XmlAttributeSchema>

export const DeviceProfileSchema = Type.Object(
  {
    AlbumArtPn: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the AlbumArtPn.' }), Type.Null()]),
    ),
    CodecProfiles: Type.Optional(
      Type.Union([
        Type.Array(CodecProfileSchema, { description: 'Gets or sets the CodecProfiles.' }),
        Type.Null(),
      ]),
    ),
    ContainerProfiles: Type.Optional(
      Type.Union([
        Type.Array(ContainerProfileSchema, { description: 'Gets or sets the ContainerProfiles.' }),
        Type.Null(),
      ]),
    ),
    DirectPlayProfiles: Type.Optional(
      Type.Union([
        Type.Array(DirectPlayProfileSchema, {
          description: 'Gets or sets the direct play profiles.',
        }),
        Type.Null(),
      ]),
    ),
    EnableAlbumArtInDidl: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether EnableAlbumArtInDidl.',
      }),
    ),
    EnableMSMediaReceiverRegistrar: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether EnableMSMediaReceiverRegistrar.',
      }),
    ),
    EnableSingleAlbumArtLimit: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether EnableSingleAlbumArtLimit.',
      }),
    ),
    EnableSingleSubtitleLimit: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether EnableSingleSubtitleLimit.',
      }),
    ),
    FriendlyName: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the FriendlyName.' }), Type.Null()]),
    ),
    Id: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the Id.' }), Type.Null()]),
    ),
    Identification: Type.Optional(DeviceIdentificationSchema),
    IgnoreTranscodeByteRangeRequests: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether IgnoreTranscodeByteRangeRequests.',
      }),
    ),
    Manufacturer: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the Manufacturer.' }), Type.Null()]),
    ),
    ManufacturerUrl: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the ManufacturerUrl.' }), Type.Null()]),
    ),
    MaxAlbumArtHeight: Type.Optional(
      Type.Integer({ description: 'Gets or sets the MaxAlbumArtHeight.' }),
    ),
    MaxAlbumArtWidth: Type.Optional(
      Type.Integer({ description: 'Gets or sets the MaxAlbumArtWidth.' }),
    ),
    MaxIconHeight: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the MaxIconHeight.' }), Type.Null()]),
    ),
    MaxIconWidth: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the MaxIconWidth.' }), Type.Null()]),
    ),
    MaxStaticBitrate: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the MaxStaticBitrate.' }),
        Type.Null(),
      ]),
    ),
    MaxStaticMusicBitrate: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the MaxStaticMusicBitrate.' }),
        Type.Null(),
      ]),
    ),
    MaxStreamingBitrate: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the MaxStreamingBitrate.' }),
        Type.Null(),
      ]),
    ),
    ModelDescription: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the ModelDescription.' }), Type.Null()]),
    ),
    ModelName: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the ModelName.' }), Type.Null()]),
    ),
    ModelNumber: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the ModelNumber.' }), Type.Null()]),
    ),
    ModelUrl: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the ModelUrl.' }), Type.Null()]),
    ),
    MusicStreamingTranscodingBitrate: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the MusicStreamingTranscodingBitrate.' }),
        Type.Null(),
      ]),
    ),
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the Name.' }), Type.Null()]),
    ),
    ProtocolInfo: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the ProtocolInfo.' }), Type.Null()]),
    ),
    RequiresPlainFolders: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether RequiresPlainFolders.',
      }),
    ),
    RequiresPlainVideoItems: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether RequiresPlainVideoItems.',
      }),
    ),
    ResponseProfiles: Type.Optional(
      Type.Union([
        Type.Array(ResponseProfileSchema, { description: 'Gets or sets the ResponseProfiles.' }),
        Type.Null(),
      ]),
    ),
    SerialNumber: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the SerialNumber.' }), Type.Null()]),
    ),
    SonyAggregationFlags: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Gets or sets the content of the aggregationFlags element in the urn:schemas-sonycom:av namespace.',
        }),
        Type.Null(),
      ]),
    ),
    SubtitleProfiles: Type.Optional(
      Type.Union([
        Type.Array(SubtitleProfileSchema, { description: 'Gets or sets the SubtitleProfiles.' }),
        Type.Null(),
      ]),
    ),
    SupportedMediaTypes: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the SupportedMediaTypes.' }),
        Type.Null(),
      ]),
    ),
    TimelineOffsetSeconds: Type.Optional(
      Type.Integer({ description: 'Gets or sets the TimelineOffsetSeconds.' }),
    ),
    TranscodingProfiles: Type.Optional(
      Type.Union([
        Type.Array(TranscodingProfileSchema, {
          description: 'Gets or sets the transcoding profiles.',
        }),
        Type.Null(),
      ]),
    ),
    UserId: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the UserId.' }), Type.Null()]),
    ),
    XmlRootAttributes: Type.Optional(
      Type.Union([
        Type.Array(XmlAttributeSchema, { description: 'Gets or sets the XmlRootAttributes.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'DeviceProfile',
    additionalProperties: false,
    description: 'Defines the MediaBrowser.Model.Dlna.DeviceProfile.',
  },
)

export type DeviceProfile = Static<typeof DeviceProfileSchema>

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
  ],
  {
    ref: 'GeneralCommandType',
    description: 'This exists simply to identify a set of known commands.',
  },
)

export type GeneralCommandType = Static<typeof GeneralCommandTypeSchema>

export const ClientCapabilitiesSchema = Type.Object(
  {
    AppStoreUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    DeviceProfile: Type.Optional(DeviceProfileSchema),
    IconUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    MessageCallbackUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PlayableMediaTypes: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    SupportedCommands: Type.Optional(
      Type.Union([Type.Array(GeneralCommandTypeSchema), Type.Null()]),
    ),
    SupportsContentUploading: Type.Optional(Type.Boolean()),
    SupportsMediaControl: Type.Optional(Type.Boolean()),
    SupportsPersistentIdentifier: Type.Optional(Type.Boolean()),
    SupportsSync: Type.Optional(Type.Boolean()),
  },
  { ref: 'ClientCapabilities', additionalProperties: false },
)

export type ClientCapabilities = Static<typeof ClientCapabilitiesSchema>

export const BaseItemSchema = Type.Object(
  {
    Container: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    DateLastSaved: Type.Optional(Type.String({ format: 'date-time' })),
    ExtraIds: Type.Optional(Type.Union([Type.Array(Type.String({ format: 'uuid' })), Type.Null()])),
    Height: Type.Optional(Type.Integer()),
    IsHD: Type.Optional(Type.Boolean({ readOnly: true })),
    IsShortcut: Type.Optional(Type.Boolean()),
    RemoteTrailers: Type.Optional(
      Type.Union([
        Type.Array(MediaUrlSchema, { description: 'Gets or sets the remote trailers.' }),
        Type.Null(),
      ]),
    ),
    ShortcutPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Size: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    SupportsExternalTransfer: Type.Optional(Type.Boolean({ readOnly: true })),
    Width: Type.Optional(Type.Integer()),
  },
  { ref: 'BaseItem', additionalProperties: false, description: 'Class BaseItem.' },
)

export type BaseItem = Static<typeof BaseItemSchema>

export const QueueItemSchema = Type.Object(
  {
    Id: Type.Optional(Type.String({ format: 'uuid' })),
    PlaylistItemId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'QueueItem', additionalProperties: false },
)

export type QueueItem = Static<typeof QueueItemSchema>

export const PlayMethodSchema = Type.Union(
  [Type.Literal('Transcode'), Type.Literal('DirectStream'), Type.Literal('DirectPlay')],
  { ref: 'PlayMethod' },
)

export type PlayMethod = Static<typeof PlayMethodSchema>

export const RepeatModeSchema = Type.Union(
  [Type.Literal('RepeatNone'), Type.Literal('RepeatAll'), Type.Literal('RepeatOne')],
  { ref: 'RepeatMode' },
)

export type RepeatMode = Static<typeof RepeatModeSchema>

export const PlayerStateInfoSchema = Type.Object(
  {
    AudioStreamIndex: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the index of the now playing audio stream.' }),
        Type.Null(),
      ]),
    ),
    CanSeek: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance can seek.',
      }),
    ),
    IsMuted: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance is muted.',
      }),
    ),
    IsPaused: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance is paused.',
      }),
    ),
    MediaSourceId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the now playing media version identifier.' }),
        Type.Null(),
      ]),
    ),
    PlayMethod: Type.Optional(PlayMethodSchema),
    PositionTicks: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the now playing position ticks.' }),
        Type.Null(),
      ]),
    ),
    RepeatMode: Type.Optional(RepeatModeSchema),
    SubtitleStreamIndex: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the index of the now playing subtitle stream.' }),
        Type.Null(),
      ]),
    ),
    VolumeLevel: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the volume level.' }), Type.Null()]),
    ),
  },
  { ref: 'PlayerStateInfo', additionalProperties: false },
)

export type PlayerStateInfo = Static<typeof PlayerStateInfoSchema>

export const TranscodeReasonSchema = Type.Union(
  [
    Type.Literal('ContainerNotSupported'),
    Type.Literal('VideoCodecNotSupported'),
    Type.Literal('AudioCodecNotSupported'),
    Type.Literal('ContainerBitrateExceedsLimit'),
    Type.Literal('AudioBitrateNotSupported'),
    Type.Literal('AudioChannelsNotSupported'),
    Type.Literal('VideoResolutionNotSupported'),
    Type.Literal('UnknownVideoStreamInfo'),
    Type.Literal('UnknownAudioStreamInfo'),
    Type.Literal('AudioProfileNotSupported'),
    Type.Literal('AudioSampleRateNotSupported'),
    Type.Literal('AnamorphicVideoNotSupported'),
    Type.Literal('InterlacedVideoNotSupported'),
    Type.Literal('SecondaryAudioNotSupported'),
    Type.Literal('RefFramesNotSupported'),
    Type.Literal('VideoBitDepthNotSupported'),
    Type.Literal('VideoBitrateNotSupported'),
    Type.Literal('VideoFramerateNotSupported'),
    Type.Literal('VideoLevelNotSupported'),
    Type.Literal('VideoProfileNotSupported'),
    Type.Literal('AudioBitDepthNotSupported'),
    Type.Literal('SubtitleCodecNotSupported'),
    Type.Literal('DirectPlayError'),
  ],
  { ref: 'TranscodeReason' },
)

export type TranscodeReason = Static<typeof TranscodeReasonSchema>

export const TranscodingInfoSchema = Type.Object(
  {
    AudioChannels: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AudioCodec: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Bitrate: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    CompletionPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Container: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Framerate: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Height: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    IsAudioDirect: Type.Optional(Type.Boolean()),
    IsVideoDirect: Type.Optional(Type.Boolean()),
    TranscodeReasons: Type.Optional(Type.Union([Type.Array(TranscodeReasonSchema), Type.Null()])),
    VideoCodec: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Width: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'TranscodingInfo', additionalProperties: false },
)

export type TranscodingInfo = Static<typeof TranscodingInfoSchema>

export const SessionInfoSchema = Type.Object(
  {
    AdditionalUsers: Type.Optional(Type.Union([Type.Array(SessionUserInfoSchema), Type.Null()])),
    ApplicationVersion: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the application version.' }),
        Type.Null(),
      ]),
    ),
    Capabilities: Type.Optional(ClientCapabilitiesSchema),
    Client: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the type of the client.' }),
        Type.Null(),
      ]),
    ),
    DeviceId: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the device id.' }), Type.Null()]),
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
    FullNowPlayingItem: Type.Optional(BaseItemSchema),
    HasCustomDeviceName: Type.Optional(Type.Boolean()),
    Id: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the id.' }), Type.Null()]),
    ),
    IsActive: Type.Optional(
      Type.Boolean({
        description: 'Gets a value indicating whether this instance is active.',
        readOnly: true,
      }),
    ),
    LastActivityDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'Gets or sets the last activity date.' }),
    ),
    LastPlaybackCheckIn: Type.Optional(
      Type.String({ format: 'date-time', description: 'Gets or sets the last playback check in.' }),
    ),
    NowPlayingItem: Type.Optional(BaseItemDtoSchema),
    NowPlayingQueue: Type.Optional(Type.Union([Type.Array(QueueItemSchema), Type.Null()])),
    NowViewingItem: Type.Optional(BaseItemDtoSchema),
    PlayState: Type.Optional(PlayerStateInfoSchema),
    PlayableMediaTypes: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'Gets or sets the playable media types.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    PlaylistItemId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    RemoteEndPoint: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the remote end point.' }), Type.Null()]),
    ),
    ServerId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    SupportedCommands: Type.Optional(
      Type.Union([
        Type.Array(GeneralCommandTypeSchema, {
          description: 'Gets or sets the supported commands.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    SupportsMediaControl: Type.Optional(Type.Boolean({ readOnly: true })),
    SupportsRemoteControl: Type.Optional(Type.Boolean({ readOnly: true })),
    TranscodingInfo: Type.Optional(TranscodingInfoSchema),
    UserId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the user id.' }),
    ),
    UserName: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the username.' }), Type.Null()]),
    ),
    UserPrimaryImageTag: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'SessionInfo', additionalProperties: false, description: 'Class SessionInfo.' },
)

export type SessionInfo = Static<typeof SessionInfoSchema>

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
    DisplayCollectionsView: Type.Optional(Type.Boolean()),
    DisplayMissingEpisodes: Type.Optional(Type.Boolean()),
    EnableLocalPassword: Type.Optional(Type.Boolean()),
    EnableNextEpisodeAutoPlay: Type.Optional(Type.Boolean()),
    GroupedFolders: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    HidePlayedInLatest: Type.Optional(Type.Boolean()),
    LatestItemsExcludes: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    MyMediaExcludes: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    OrderedViews: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    PlayDefaultAudioTrack: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether [play default audio track].',
      }),
    ),
    RememberAudioSelections: Type.Optional(Type.Boolean()),
    RememberSubtitleSelections: Type.Optional(Type.Boolean()),
    SubtitleLanguagePreference: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the subtitle language preference.' }),
        Type.Null(),
      ]),
    ),
    SubtitleMode: Type.Optional(SubtitlePlaybackModeSchema),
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
    AccessSchedules: Type.Optional(Type.Union([Type.Array(AccessScheduleSchema), Type.Null()])),
    AuthenticationProviderId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    BlockUnratedItems: Type.Optional(Type.Union([Type.Array(UnratedItemSchema), Type.Null()])),
    BlockedChannels: Type.Optional(
      Type.Union([Type.Array(Type.String({ format: 'uuid' })), Type.Null()]),
    ),
    BlockedMediaFolders: Type.Optional(
      Type.Union([Type.Array(Type.String({ format: 'uuid' })), Type.Null()]),
    ),
    BlockedTags: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    EnableAllChannels: Type.Optional(Type.Boolean()),
    EnableAllDevices: Type.Optional(Type.Boolean()),
    EnableAllFolders: Type.Optional(Type.Boolean()),
    EnableAudioPlaybackTranscoding: Type.Optional(Type.Boolean()),
    EnableContentDeletion: Type.Optional(Type.Boolean()),
    EnableContentDeletionFromFolders: Type.Optional(
      Type.Union([Type.Array(Type.String()), Type.Null()]),
    ),
    EnableContentDownloading: Type.Optional(Type.Boolean()),
    EnableLiveTvAccess: Type.Optional(Type.Boolean()),
    EnableLiveTvManagement: Type.Optional(Type.Boolean()),
    EnableMediaConversion: Type.Optional(Type.Boolean()),
    EnableMediaPlayback: Type.Optional(Type.Boolean()),
    EnablePlaybackRemuxing: Type.Optional(Type.Boolean()),
    EnablePublicSharing: Type.Optional(Type.Boolean()),
    EnableRemoteAccess: Type.Optional(Type.Boolean()),
    EnableRemoteControlOfOtherUsers: Type.Optional(Type.Boolean()),
    EnableSharedDeviceControl: Type.Optional(Type.Boolean()),
    EnableSyncTranscoding: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether [enable synchronize].',
      }),
    ),
    EnableUserPreferenceAccess: Type.Optional(Type.Boolean()),
    EnableVideoPlaybackTranscoding: Type.Optional(Type.Boolean()),
    EnabledChannels: Type.Optional(
      Type.Union([Type.Array(Type.String({ format: 'uuid' })), Type.Null()]),
    ),
    EnabledDevices: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    EnabledFolders: Type.Optional(
      Type.Union([Type.Array(Type.String({ format: 'uuid' })), Type.Null()]),
    ),
    ForceRemoteSourceTranscoding: Type.Optional(Type.Boolean()),
    InvalidLoginAttemptCount: Type.Optional(Type.Integer()),
    IsAdministrator: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance is administrator.',
      }),
    ),
    IsDisabled: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance is disabled.',
      }),
    ),
    IsHidden: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance is hidden.',
      }),
    ),
    LoginAttemptsBeforeLockout: Type.Optional(Type.Integer()),
    MaxActiveSessions: Type.Optional(Type.Integer()),
    MaxParentalRating: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the max parental rating.' }),
        Type.Null(),
      ]),
    ),
    PasswordResetProviderId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    RemoteClientBitrateLimit: Type.Optional(Type.Integer()),
    SyncPlayAccess: Type.Optional(SyncPlayUserAccessTypeSchema),
  },
  { ref: 'UserPolicy', additionalProperties: false },
)

export type UserPolicy = Static<typeof UserPolicySchema>

export const UserDtoSchema = Type.Object(
  {
    Configuration: Type.Optional(UserConfigurationSchema),
    EnableAutoLogin: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Gets or sets whether async login is enabled or not.' }),
        Type.Null(),
      ]),
    ),
    HasConfiguredEasyPassword: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether this instance has configured easy password.',
      }),
    ),
    HasConfiguredPassword: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether this instance has configured password.',
      }),
    ),
    HasPassword: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance has password.',
      }),
    ),
    Id: Type.Optional(Type.String({ format: 'uuid', description: 'Gets or sets the id.' })),
    LastActivityDate: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'Gets or sets the last activity date.' }),
        Type.Null(),
      ]),
    ),
    LastLoginDate: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'Gets or sets the last login date.' }),
        Type.Null(),
      ]),
    ),
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    Policy: Type.Optional(UserPolicySchema),
    PrimaryImageAspectRatio: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Gets or sets the primary image aspect ratio.' }),
        Type.Null(),
      ]),
    ),
    PrimaryImageTag: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the primary image tag.' }),
        Type.Null(),
      ]),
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
            'Gets or sets the name of the server.\r\nThis is not used by the server and is for client-side usage only.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'UserDto', additionalProperties: false, description: 'Class UserDto.' },
)

export type UserDto = Static<typeof UserDtoSchema>

export const AuthenticationResultSchema = Type.Object(
  {
    AccessToken: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ServerId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    SessionInfo: Type.Optional(SessionInfoSchema),
    User: Type.Optional(UserDtoSchema),
  },
  { ref: 'AuthenticationResult', additionalProperties: false },
)

export type AuthenticationResult = Static<typeof AuthenticationResultSchema>

export const BaseItemDtoQueryResultSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Union([
        Type.Array(BaseItemDtoSchema, { description: 'Gets or sets the items.' }),
        Type.Null(),
      ]),
    ),
    StartIndex: Type.Optional(
      Type.Integer({ description: 'The index of the first record in Items.' }),
    ),
    TotalRecordCount: Type.Optional(
      Type.Integer({ description: 'The total number of records available.' }),
    ),
  },
  { ref: 'BaseItemDtoQueryResult', additionalProperties: false },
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
    IndexNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    IsAutomated: Type.Optional(Type.Boolean()),
    MetadataCountryCode: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the metadata country code.' }),
        Type.Null(),
      ]),
    ),
    MetadataLanguage: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the metadata language.' }),
        Type.Null(),
      ]),
    ),
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    ParentIndexNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Path: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the path.' }), Type.Null()]),
    ),
    PremiereDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    ProviderIds: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.String(), {
          description: 'Gets or sets the provider ids.',
        }),
        Type.Null(),
      ]),
    ),
    SeriesName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Year: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the year.' }), Type.Null()]),
    ),
  },
  { ref: 'BookInfo', additionalProperties: false },
)

export type BookInfo = Static<typeof BookInfoSchema>

export const BookInfoRemoteSearchQuerySchema = Type.Object(
  {
    IncludeDisabledProviders: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
    ItemId: Type.Optional(Type.String({ format: 'uuid' })),
    SearchInfo: Type.Optional(BookInfoSchema),
    SearchProviderName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Will only search within the given provider when set.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'BookInfoRemoteSearchQuery', additionalProperties: false },
)

export type BookInfoRemoteSearchQuery = Static<typeof BookInfoRemoteSearchQuerySchema>

export const BoxSetInfoSchema = Type.Object(
  {
    IndexNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    IsAutomated: Type.Optional(Type.Boolean()),
    MetadataCountryCode: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the metadata country code.' }),
        Type.Null(),
      ]),
    ),
    MetadataLanguage: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the metadata language.' }),
        Type.Null(),
      ]),
    ),
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    ParentIndexNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Path: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the path.' }), Type.Null()]),
    ),
    PremiereDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    ProviderIds: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.String(), {
          description: 'Gets or sets the provider ids.',
        }),
        Type.Null(),
      ]),
    ),
    Year: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the year.' }), Type.Null()]),
    ),
  },
  { ref: 'BoxSetInfo', additionalProperties: false },
)

export type BoxSetInfo = Static<typeof BoxSetInfoSchema>

export const BoxSetInfoRemoteSearchQuerySchema = Type.Object(
  {
    IncludeDisabledProviders: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
    ItemId: Type.Optional(Type.String({ format: 'uuid' })),
    SearchInfo: Type.Optional(BoxSetInfoSchema),
    SearchProviderName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Will only search within the given provider when set.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'BoxSetInfoRemoteSearchQuery', additionalProperties: false },
)

export type BoxSetInfoRemoteSearchQuery = Static<typeof BoxSetInfoRemoteSearchQuerySchema>

export const BrandingOptionsSchema = Type.Object(
  {
    CustomCss: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the custom CSS.' }), Type.Null()]),
    ),
    LoginDisclaimer: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the login disclaimer.' }), Type.Null()]),
    ),
  },
  { ref: 'BrandingOptions', additionalProperties: false },
)

export type BrandingOptions = Static<typeof BrandingOptionsSchema>

export const BufferRequestDtoSchema = Type.Object(
  {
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
    PositionTicks: Type.Optional(Type.Integer({ description: 'Gets or sets the position ticks.' })),
    When: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Gets or sets when the request has been made by the client.',
      }),
    ),
  },
  { ref: 'BufferRequestDto', additionalProperties: false, description: 'Class BufferRequestDto.' },
)

export type BufferRequestDto = Static<typeof BufferRequestDtoSchema>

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

export const ChannelMediaTypeSchema = Type.Union(
  [Type.Literal('Audio'), Type.Literal('Video'), Type.Literal('Photo')],
  { ref: 'ChannelMediaType' },
)

export type ChannelMediaType = Static<typeof ChannelMediaTypeSchema>

export const ChannelFeaturesSchema = Type.Object(
  {
    AutoRefreshLevels: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the automatic refresh levels.' }),
        Type.Null(),
      ]),
    ),
    CanFilter: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance can filter.',
      }),
    ),
    CanSearch: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance can search.',
      }),
    ),
    ContentTypes: Type.Optional(
      Type.Union([
        Type.Array(ChannelMediaContentTypeSchema, {
          description: 'Gets or sets the content types.',
        }),
        Type.Null(),
      ]),
    ),
    DefaultSortFields: Type.Optional(
      Type.Union([
        Type.Array(ChannelItemSortFieldSchema, {
          description: 'Gets or sets the default sort orders.',
        }),
        Type.Null(),
      ]),
    ),
    Id: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the identifier.' }), Type.Null()]),
    ),
    MaxPageSize: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Represents the maximum number of records the channel allows retrieving at a time.',
        }),
        Type.Null(),
      ]),
    ),
    MediaTypes: Type.Optional(
      Type.Union([
        Type.Array(ChannelMediaTypeSchema, { description: 'Gets or sets the media types.' }),
        Type.Null(),
      ]),
    ),
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    SupportsContentDownloading: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether [supports content downloading].',
      }),
    ),
    SupportsLatestMedia: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether [supports latest media].',
      }),
    ),
    SupportsSortOrderToggle: Type.Optional(
      Type.Boolean({
        description: 'Indicates if a sort ascending/descending toggle is supported or not.',
      }),
    ),
  },
  { ref: 'ChannelFeatures', additionalProperties: false },
)

export type ChannelFeatures = Static<typeof ChannelFeaturesSchema>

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

export const NameIdPairSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the identifier.' }), Type.Null()]),
    ),
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
  },
  { ref: 'NameIdPair', additionalProperties: false },
)

export type NameIdPair = Static<typeof NameIdPairSchema>

export const TunerChannelMappingSchema = Type.Object(
  {
    Id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ProviderChannelId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ProviderChannelName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'TunerChannelMapping', additionalProperties: false },
)

export type TunerChannelMapping = Static<typeof TunerChannelMappingSchema>

export const ChannelMappingOptionsDtoSchema = Type.Object(
  {
    Mappings: Type.Optional(
      Type.Union([
        Type.Array(NameValuePairSchema, { description: 'Gets or sets list of mappings.' }),
        Type.Null(),
      ]),
    ),
    ProviderChannels: Type.Optional(
      Type.Union([
        Type.Array(NameIdPairSchema, { description: 'Gets or sets list of provider channels.' }),
        Type.Null(),
      ]),
    ),
    ProviderName: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets provider name.' }), Type.Null()]),
    ),
    TunerChannels: Type.Optional(
      Type.Union([
        Type.Array(TunerChannelMappingSchema, {
          description: 'Gets or sets list of tuner channels.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'ChannelMappingOptionsDto',
    additionalProperties: false,
    description: 'Channel mapping options dto.',
  },
)

export type ChannelMappingOptionsDto = Static<typeof ChannelMappingOptionsDtoSchema>

export const ClientCapabilitiesDtoSchema = Type.Object(
  {
    AppStoreUrl: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the app store url.' }), Type.Null()]),
    ),
    DeviceProfile: Type.Optional(DeviceProfileSchema),
    IconUrl: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the icon url.' }), Type.Null()]),
    ),
    MessageCallbackUrl: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the message callback url.' }),
        Type.Null(),
      ]),
    ),
    PlayableMediaTypes: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'Gets or sets the list of playable media types.',
        }),
        Type.Null(),
      ]),
    ),
    SupportedCommands: Type.Optional(
      Type.Union([
        Type.Array(GeneralCommandTypeSchema, {
          description: 'Gets or sets the list of supported commands.',
        }),
        Type.Null(),
      ]),
    ),
    SupportsContentUploading: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether session supports content uploading.',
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
    SupportsSync: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether session supports sync.',
      }),
    ),
  },
  {
    ref: 'ClientCapabilitiesDto',
    additionalProperties: false,
    description: 'Client capabilities dto.',
  },
)

export type ClientCapabilitiesDto = Static<typeof ClientCapabilitiesDtoSchema>

export const CollectionCreationResultSchema = Type.Object(
  { Id: Type.Optional(Type.String({ format: 'uuid' })) },
  { ref: 'CollectionCreationResult', additionalProperties: false },
)

export type CollectionCreationResult = Static<typeof CollectionCreationResultSchema>

export const ConfigurationPageTypeSchema = Type.Union(
  [Type.Literal('PluginConfiguration'), Type.Literal('None')],
  { ref: 'ConfigurationPageType', description: 'Enum ConfigurationPageType.' },
)

export type ConfigurationPageType = Static<typeof ConfigurationPageTypeSchema>

export const ConfigurationPageInfoSchema = Type.Object(
  {
    ConfigurationPageType: Type.Optional(ConfigurationPageTypeSchema),
    DisplayName: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the display name.' }), Type.Null()]),
    ),
    EnableInMainMenu: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether the configurations page is enabled in the main menu.',
      }),
    ),
    MenuIcon: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the menu icon.' }), Type.Null()]),
    ),
    MenuSection: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the menu section.' }), Type.Null()]),
    ),
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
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

export const ControlResponseSchema = Type.Object(
  {
    Headers: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.String(), { readOnly: true }), Type.Null()]),
    ),
    IsSuccessful: Type.Optional(Type.Boolean()),
    Xml: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ControlResponse', additionalProperties: false },
)

export type ControlResponse = Static<typeof ControlResponseSchema>

export const CountryInfoSchema = Type.Object(
  {
    DisplayName: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the display name.' }), Type.Null()]),
    ),
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    ThreeLetterISORegionName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the name of the three letter ISO region.' }),
        Type.Null(),
      ]),
    ),
    TwoLetterISORegionName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the name of the two letter ISO region.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'CountryInfo', additionalProperties: false, description: 'Class CountryInfo.' },
)

export type CountryInfo = Static<typeof CountryInfoSchema>

export const CreatePlaylistDtoSchema = Type.Object(
  {
    Ids: Type.Optional(
      Type.Union([
        Type.Array(Type.String({ format: 'uuid' }), {
          description: 'Gets or sets item ids to add to the playlist.',
        }),
        Type.Null(),
      ]),
    ),
    MediaType: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the media type.' }), Type.Null()]),
    ),
    Name: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the name of the new playlist.' }),
        Type.Null(),
      ]),
    ),
    UserId: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'Gets or sets the user id.' }),
        Type.Null(),
      ]),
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
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the username.' }), Type.Null()]),
    ),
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
    DisplayName: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the display name.' }), Type.Null()]),
    ),
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    ThreeLetterISOLanguageName: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Gets or sets the name of the three letter ISO language.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    ThreeLetterISOLanguageNames: Type.Optional(
      Type.Union([Type.Array(Type.String()), Type.Null()]),
    ),
    TwoLetterISOLanguageName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the name of the two letter ISO language.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'CultureDto', additionalProperties: false, description: 'Class CultureDto.' },
)

export type CultureDto = Static<typeof CultureDtoSchema>

export const DayPatternSchema = Type.Union(
  [Type.Literal('Daily'), Type.Literal('Weekdays'), Type.Literal('Weekends')],
  { ref: 'DayPattern' },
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

export const DeviceInfoSchema = Type.Object(
  {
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
    Capabilities: Type.Optional(ClientCapabilitiesSchema),
    DateLastActivity: Type.Optional(
      Type.String({ format: 'date-time', description: 'Gets or sets the date last modified.' }),
    ),
    IconUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Id: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the identifier.' }), Type.Null()]),
    ),
    LastUserId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the last user identifier.' }),
    ),
    LastUserName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the last name of the user.' }),
        Type.Null(),
      ]),
    ),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'DeviceInfo', additionalProperties: false },
)

export type DeviceInfo = Static<typeof DeviceInfoSchema>

export const DeviceInfoQueryResultSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Union([
        Type.Array(DeviceInfoSchema, { description: 'Gets or sets the items.' }),
        Type.Null(),
      ]),
    ),
    StartIndex: Type.Optional(
      Type.Integer({ description: 'The index of the first record in Items.' }),
    ),
    TotalRecordCount: Type.Optional(
      Type.Integer({ description: 'The total number of records available.' }),
    ),
  },
  { ref: 'DeviceInfoQueryResult', additionalProperties: false },
)

export type DeviceInfoQueryResult = Static<typeof DeviceInfoQueryResultSchema>

export const DeviceOptionsSchema = Type.Object(
  { CustomName: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
  { ref: 'DeviceOptions', additionalProperties: false },
)

export type DeviceOptions = Static<typeof DeviceOptionsSchema>

export const DeviceProfileTypeSchema = Type.Union([Type.Literal('System'), Type.Literal('User')], {
  ref: 'DeviceProfileType',
})

export type DeviceProfileType = Static<typeof DeviceProfileTypeSchema>

export const DeviceProfileInfoSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the identifier.' }), Type.Null()]),
    ),
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    Type: Type.Optional(DeviceProfileTypeSchema),
  },
  { ref: 'DeviceProfileInfo', additionalProperties: false },
)

export type DeviceProfileInfo = Static<typeof DeviceProfileInfoSchema>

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
    Client: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the client.' }), Type.Null()]),
    ),
    CustomPrefs: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.String(), {
          description: 'Gets or sets the custom prefs.',
        }),
        Type.Null(),
      ]),
    ),
    Id: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the user id.' }), Type.Null()]),
    ),
    IndexBy: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the index by.' }), Type.Null()]),
    ),
    PrimaryImageHeight: Type.Optional(
      Type.Integer({ description: 'Gets or sets the height of the primary image.' }),
    ),
    PrimaryImageWidth: Type.Optional(
      Type.Integer({ description: 'Gets or sets the width of the primary image.' }),
    ),
    RememberIndexing: Type.Optional(
      Type.Boolean({ description: 'Gets or sets a value indicating whether [remember indexing].' }),
    ),
    RememberSorting: Type.Optional(
      Type.Boolean({ description: 'Gets or sets a value indicating whether [remember sorting].' }),
    ),
    ScrollDirection: Type.Optional(ScrollDirectionSchema),
    ShowBackdrop: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether to show backdrops on this item.',
      }),
    ),
    ShowSidebar: Type.Optional(
      Type.Boolean({ description: 'Gets or sets a value indicating whether [show sidebar].' }),
    ),
    SortBy: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the sort by.' }), Type.Null()]),
    ),
    SortOrder: Type.Optional(SortOrderSchema),
    ViewType: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the type of the view.' }), Type.Null()]),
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

export const EndPointInfoSchema = Type.Object(
  { IsInNetwork: Type.Optional(Type.Boolean()), IsLocal: Type.Optional(Type.Boolean()) },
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
  ],
  {
    ref: 'ExternalIdMediaType',
    description: 'The specific media type of an MediaBrowser.Model.Providers.ExternalIdInfo.',
  },
)

export type ExternalIdMediaType = Static<typeof ExternalIdMediaTypeSchema>

export const ExternalIdInfoSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Gets or sets the unique key for this id. This key should be unique across all providers.',
        }),
        Type.Null(),
      ]),
    ),
    Name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Gets or sets the display name of the external id provider (IE: IMDB, MusicBrainz, etc).',
        }),
        Type.Null(),
      ]),
    ),
    Type: Type.Optional(ExternalIdMediaTypeSchema),
    UrlFormatString: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the URL format string.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'ExternalIdInfo',
    additionalProperties: false,
    description: 'Represents the external id information for serialization to the client.',
  },
)

export type ExternalIdInfo = Static<typeof ExternalIdInfoSchema>

export const FFmpegLocationSchema = Type.Union(
  [
    Type.Literal('NotFound'),
    Type.Literal('SetByArgument'),
    Type.Literal('Custom'),
    Type.Literal('System'),
  ],
  { ref: 'FFmpegLocation', description: 'Enum describing the location of the FFmpeg tool.' },
)

export type FFmpegLocation = Static<typeof FFmpegLocationSchema>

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
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets the name.', readOnly: true }), Type.Null()]),
    ),
    Path: Type.Optional(
      Type.Union([Type.String({ description: 'Gets the path.', readOnly: true }), Type.Null()]),
    ),
    Type: Type.Optional(FileSystemEntryTypeSchema),
  },
  {
    ref: 'FileSystemEntryInfo',
    additionalProperties: false,
    description: 'Class FileSystemEntryInfo.',
  },
)

export type FileSystemEntryInfo = Static<typeof FileSystemEntryInfoSchema>

export const FontFileSchema = Type.Object(
  {
    DateCreated: Type.Optional(
      Type.String({ format: 'date-time', description: 'Gets or sets the date created.' }),
    ),
    DateModified: Type.Optional(
      Type.String({ format: 'date-time', description: 'Gets or sets the date modified.' }),
    ),
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    Size: Type.Optional(Type.Integer({ description: 'Gets or sets the size.' })),
  },
  { ref: 'FontFile', additionalProperties: false, description: 'Class FontFile.' },
)

export type FontFile = Static<typeof FontFileSchema>

export const ForgotPasswordActionSchema = Type.Union(
  [Type.Literal('ContactAdmin'), Type.Literal('PinCode'), Type.Literal('InNetworkRequired')],
  { ref: 'ForgotPasswordAction' },
)

export type ForgotPasswordAction = Static<typeof ForgotPasswordActionSchema>

export const ForgotPasswordDtoSchema = Type.Object(
  {
    EnteredUsername: Type.String({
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

export const ForgotPasswordResultSchema = Type.Object(
  {
    Action: Type.Optional(ForgotPasswordActionSchema),
    PinExpirationDate: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'Gets or sets the pin expiration date.' }),
        Type.Null(),
      ]),
    ),
    PinFile: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the pin file.' }), Type.Null()]),
    ),
  },
  { ref: 'ForgotPasswordResult', additionalProperties: false },
)

export type ForgotPasswordResult = Static<typeof ForgotPasswordResultSchema>

export const GeneralCommandSchema = Type.Object(
  {
    Arguments: Type.Optional(Type.Union([Type.Record(Type.String(), Type.String()), Type.Null()])),
    ControllingUserId: Type.Optional(Type.String({ format: 'uuid' })),
    Name: Type.Optional(GeneralCommandTypeSchema),
  },
  { ref: 'GeneralCommand', additionalProperties: false },
)

export type GeneralCommand = Static<typeof GeneralCommandSchema>

export const ItemFieldsSchema = Type.Union(
  [
    Type.Literal('AirTime'),
    Type.Literal('CanDelete'),
    Type.Literal('CanDownload'),
    Type.Literal('ChannelInfo'),
    Type.Literal('Chapters'),
    Type.Literal('ChildCount'),
    Type.Literal('CumulativeRunTimeTicks'),
    Type.Literal('CustomRating'),
    Type.Literal('DateCreated'),
    Type.Literal('DateLastMediaAdded'),
    Type.Literal('DisplayPreferencesId'),
    Type.Literal('Etag'),
    Type.Literal('ExternalUrls'),
    Type.Literal('Genres'),
    Type.Literal('HomePageUrl'),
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
    Type.Literal('ScreenshotImageTags'),
    Type.Literal('SeriesPrimaryImage'),
    Type.Literal('SeriesStudio'),
    Type.Literal('SortName'),
    Type.Literal('SpecialEpisodeNumbers'),
    Type.Literal('Studios'),
    Type.Literal('BasicSyncInfo'),
    Type.Literal('SyncInfo'),
    Type.Literal('Taglines'),
    Type.Literal('Tags'),
    Type.Literal('RemoteTrailers'),
    Type.Literal('MediaStreams'),
    Type.Literal('SeasonUserData'),
    Type.Literal('ServiceName'),
    Type.Literal('ThemeSongIds'),
    Type.Literal('ThemeVideoIds'),
    Type.Literal('ExternalEtag'),
    Type.Literal('PresentationUniqueKey'),
    Type.Literal('InheritedParentalRatingValue'),
    Type.Literal('ExternalSeriesId'),
    Type.Literal('SeriesPresentationUniqueKey'),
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
    EnableImageTypes: Type.Optional(
      Type.Union([
        Type.Array(ImageTypeSchema, {
          description: 'Gets or sets the image types to include in the output.\r\nOptional.',
        }),
        Type.Null(),
      ]),
    ),
    EnableImages: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Gets or sets include image information in output.\r\nOptional.',
        }),
        Type.Null(),
      ]),
    ),
    EnableTotalRecordCount: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether retrieve total record count.',
      }),
    ),
    EnableUserData: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Gets or sets include user data.\r\nOptional.' }),
        Type.Null(),
      ]),
    ),
    Fields: Type.Optional(
      Type.Union([
        Type.Array(ItemFieldsSchema, {
          description:
            'Gets or sets specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines.\r\nOptional.',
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
    Genres: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'Gets or sets the genres to return guide information for.',
        }),
        Type.Null(),
      ]),
    ),
    HasAired: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Gets or sets filter by programs that have completed airing, or not.\r\nOptional.',
        }),
        Type.Null(),
      ]),
    ),
    ImageTypeLimit: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Gets or sets the max number of images to return, per image type.\r\nOptional.',
        }),
        Type.Null(),
      ]),
    ),
    IsAiring: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Gets or sets filter by programs that are currently airing, or not.\r\nOptional.',
        }),
        Type.Null(),
      ]),
    ),
    IsKids: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Gets or sets filter for kids.\r\nOptional.' }),
        Type.Null(),
      ]),
    ),
    IsMovie: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Gets or sets filter for movies.\r\nOptional.' }),
        Type.Null(),
      ]),
    ),
    IsNews: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Gets or sets filter for news.\r\nOptional.' }),
        Type.Null(),
      ]),
    ),
    IsSeries: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Gets or sets filter for series.\r\nOptional.' }),
        Type.Null(),
      ]),
    ),
    IsSports: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Gets or sets filter for sports.\r\nOptional.' }),
        Type.Null(),
      ]),
    ),
    LibrarySeriesId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Gets or sets filter by library series id.\r\nOptional.',
      }),
    ),
    Limit: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Gets or sets the maximum number of records to return.\r\nOptional.',
        }),
        Type.Null(),
      ]),
    ),
    MaxEndDate: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Gets or sets the maximum premiere end date.\r\nOptional.',
        }),
        Type.Null(),
      ]),
    ),
    MaxStartDate: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Gets or sets the maximum premiere start date.\r\nOptional.',
        }),
        Type.Null(),
      ]),
    ),
    MinEndDate: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Gets or sets the minimum premiere end date.\r\nOptional.',
        }),
        Type.Null(),
      ]),
    ),
    MinStartDate: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Gets or sets the minimum premiere start date.\r\nOptional.',
        }),
        Type.Null(),
      ]),
    ),
    SeriesTimerId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets filter by series timer id.\r\nOptional.' }),
        Type.Null(),
      ]),
    ),
    SortBy: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Gets or sets specify one or more sort orders, comma delimited. Options: Name, StartDate.\r\nOptional.',
        }),
        Type.Null(),
      ]),
    ),
    SortOrder: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets sort Order - Ascending,Descending.' }),
        Type.Null(),
      ]),
    ),
    StartIndex: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Gets or sets the record index to start at. All items with a lower index will be dropped from the results.\r\nOptional.',
        }),
        Type.Null(),
      ]),
    ),
    UserId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets optional. Filter by user id.' }),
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
      Type.String({ format: 'uuid', description: 'Gets the group identifier.', readOnly: true }),
    ),
    GroupName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets the group name.', readOnly: true }),
        Type.Null(),
      ]),
    ),
    LastUpdatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Gets the date when this DTO has been created.',
        readOnly: true,
      }),
    ),
    Participants: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), { description: 'Gets the participants.', readOnly: true }),
        Type.Null(),
      ]),
    ),
    State: Type.Optional(GroupStateTypeSchema),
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
    Type.Literal('CreateGroupDenied'),
    Type.Literal('JoinGroupDenied'),
    Type.Literal('LibraryAccessDenied'),
  ],
  { ref: 'GroupUpdateType', description: 'Enum GroupUpdateType.' },
)

export type GroupUpdateType = Static<typeof GroupUpdateTypeSchema>

export const GuideInfoSchema = Type.Object(
  {
    EndDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'Gets or sets the end date.' }),
    ),
    StartDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'Gets or sets the start date.' }),
    ),
  },
  { ref: 'GuideInfo', additionalProperties: false },
)

export type GuideInfo = Static<typeof GuideInfoSchema>

export const VersionSchema = Type.Object(
  {
    Build: Type.Optional(Type.Integer({ readOnly: true })),
    Major: Type.Optional(Type.Integer({ readOnly: true })),
    MajorRevision: Type.Optional(Type.Integer({ readOnly: true })),
    Minor: Type.Optional(Type.Integer({ readOnly: true })),
    MinorRevision: Type.Optional(Type.Integer({ readOnly: true })),
    Revision: Type.Optional(Type.Integer({ readOnly: true })),
  },
  { ref: 'Version', additionalProperties: false },
)

export type Version = Static<typeof VersionSchema>

export const IPluginSchema = Type.Object(
  {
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
    Description: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets the Description.', readOnly: true }),
        Type.Null(),
      ]),
    ),
    Id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets the unique id.', readOnly: true }),
    ),
    Name: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets the name of the plugin.', readOnly: true }),
        Type.Null(),
      ]),
    ),
    Version: Type.Optional(VersionSchema),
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

export const ImageByNameInfoSchema = Type.Object(
  {
    Context: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the context.' }), Type.Null()]),
    ),
    FileLength: Type.Optional(
      Type.Integer({ description: 'Gets or sets the length of the file.' }),
    ),
    Format: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the format.' }), Type.Null()]),
    ),
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    Theme: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the theme.' }), Type.Null()]),
    ),
  },
  { ref: 'ImageByNameInfo', additionalProperties: false },
)

export type ImageByNameInfo = Static<typeof ImageByNameInfoSchema>

export const ImageFormatSchema = Type.Union(
  [
    Type.Literal('Bmp'),
    Type.Literal('Gif'),
    Type.Literal('Jpg'),
    Type.Literal('Png'),
    Type.Literal('Webp'),
  ],
  { ref: 'ImageFormat', description: 'Enum ImageOutputFormat.' },
)

export type ImageFormat = Static<typeof ImageFormatSchema>

export const ImageInfoSchema = Type.Object(
  {
    BlurHash: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the blurhash.' }), Type.Null()]),
    ),
    Height: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the height.' }), Type.Null()]),
    ),
    ImageIndex: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the index of the image.' }),
        Type.Null(),
      ]),
    ),
    ImageTag: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the image tag.' }), Type.Null()]),
    ),
    ImageType: Type.Optional(ImageTypeSchema),
    Path: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the path.' }), Type.Null()]),
    ),
    Size: Type.Optional(Type.Integer({ description: 'Gets or sets the size.' })),
    Width: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the width.' }), Type.Null()]),
    ),
  },
  { ref: 'ImageInfo', additionalProperties: false, description: 'Class ImageInfo.' },
)

export type ImageInfo = Static<typeof ImageInfoSchema>

export const ImageProviderInfoSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets the name.', readOnly: true }), Type.Null()]),
    ),
    SupportedImages: Type.Optional(
      Type.Union([
        Type.Array(ImageTypeSchema, {
          description: 'Gets the supported image types.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'ImageProviderInfo',
    additionalProperties: false,
    description: 'Class ImageProviderInfo.',
  },
)

export type ImageProviderInfo = Static<typeof ImageProviderInfoSchema>

export const ImageSavingConventionSchema = Type.Union(
  [Type.Literal('Legacy'), Type.Literal('Compatible')],
  { ref: 'ImageSavingConvention' },
)

export type ImageSavingConvention = Static<typeof ImageSavingConventionSchema>

export const InstallationInfoSchema = Type.Object(
  {
    Changelog: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the changelog for this version.' }),
        Type.Null(),
      ]),
    ),
    Checksum: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets a checksum for the binary.' }),
        Type.Null(),
      ]),
    ),
    Guid: Type.Optional(Type.String({ format: 'uuid', description: 'Gets or sets the Id.' })),
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    SourceUrl: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the source URL.' }), Type.Null()]),
    ),
    Version: Type.Optional(VersionSchema),
  },
  { ref: 'InstallationInfo', additionalProperties: false, description: 'Class InstallationInfo.' },
)

export type InstallationInfo = Static<typeof InstallationInfoSchema>

export const ItemCountsSchema = Type.Object(
  {
    AlbumCount: Type.Optional(Type.Integer({ description: 'Gets or sets the album count.' })),
    ArtistCount: Type.Optional(Type.Integer({ description: 'Gets or sets the artist count.' })),
    BookCount: Type.Optional(Type.Integer({ description: 'Gets or sets the book count.' })),
    BoxSetCount: Type.Optional(Type.Integer({ description: 'Gets or sets the box set count.' })),
    EpisodeCount: Type.Optional(Type.Integer({ description: 'Gets or sets the episode count.' })),
    ItemCount: Type.Optional(Type.Integer({ description: 'Gets or sets the item count.' })),
    MovieCount: Type.Optional(Type.Integer({ description: 'Gets or sets the movie count.' })),
    MusicVideoCount: Type.Optional(
      Type.Integer({ description: 'Gets or sets the music video count.' }),
    ),
    ProgramCount: Type.Optional(Type.Integer({ description: 'Gets or sets the program count.' })),
    SeriesCount: Type.Optional(Type.Integer({ description: 'Gets or sets the series count.' })),
    SongCount: Type.Optional(Type.Integer({ description: 'Gets or sets the song count.' })),
    TrailerCount: Type.Optional(Type.Integer({ description: 'Gets or sets the trailer count.' })),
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

export const LibraryOptionInfoDtoSchema = Type.Object(
  {
    DefaultEnabled: Type.Optional(
      Type.Boolean({ description: 'Gets or sets a value indicating whether default enabled.' }),
    ),
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets name.' }), Type.Null()]),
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
    DefaultImageOptions: Type.Optional(
      Type.Union([
        Type.Array(ImageOptionSchema, { description: 'Gets or sets the default image options.' }),
        Type.Null(),
      ]),
    ),
    ImageFetchers: Type.Optional(
      Type.Union([
        Type.Array(LibraryOptionInfoDtoSchema, { description: 'Gets or sets the image fetchers.' }),
        Type.Null(),
      ]),
    ),
    MetadataFetchers: Type.Optional(
      Type.Union([
        Type.Array(LibraryOptionInfoDtoSchema, {
          description: 'Gets or sets the metadata fetchers.',
        }),
        Type.Null(),
      ]),
    ),
    SupportedImageTypes: Type.Optional(
      Type.Union([
        Type.Array(ImageTypeSchema, { description: 'Gets or sets the supported image types.' }),
        Type.Null(),
      ]),
    ),
    Type: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the type.' }), Type.Null()]),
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
    MetadataReaders: Type.Optional(
      Type.Union([
        Type.Array(LibraryOptionInfoDtoSchema, {
          description: 'Gets or sets the metadata readers.',
        }),
        Type.Null(),
      ]),
    ),
    MetadataSavers: Type.Optional(
      Type.Union([
        Type.Array(LibraryOptionInfoDtoSchema, {
          description: 'Gets or sets the metadata savers.',
        }),
        Type.Null(),
      ]),
    ),
    SubtitleFetchers: Type.Optional(
      Type.Union([
        Type.Array(LibraryOptionInfoDtoSchema, {
          description: 'Gets or sets the subtitle fetchers.',
        }),
        Type.Null(),
      ]),
    ),
    TypeOptions: Type.Optional(
      Type.Union([
        Type.Array(LibraryTypeOptionsDtoSchema, { description: 'Gets or sets the type options.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'LibraryOptionsResultDto',
    additionalProperties: false,
    description: 'Library options result dto.',
  },
)

export type LibraryOptionsResultDto = Static<typeof LibraryOptionsResultDtoSchema>

export const LibraryUpdateInfoSchema = Type.Object(
  {
    CollectionFolders: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    FoldersAddedTo: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), { description: 'Gets or sets the folders added to.' }),
        Type.Null(),
      ]),
    ),
    FoldersRemovedFrom: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), { description: 'Gets or sets the folders removed from.' }),
        Type.Null(),
      ]),
    ),
    IsEmpty: Type.Optional(Type.Boolean({ readOnly: true })),
    ItemsAdded: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), { description: 'Gets or sets the items added.' }),
        Type.Null(),
      ]),
    ),
    ItemsRemoved: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), { description: 'Gets or sets the items removed.' }),
        Type.Null(),
      ]),
    ),
    ItemsUpdated: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), { description: 'Gets or sets the items updated.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'LibraryUpdateInfo',
    additionalProperties: false,
    description: 'Class LibraryUpdateInfo.',
  },
)

export type LibraryUpdateInfo = Static<typeof LibraryUpdateInfoSchema>

export const ListingsProviderInfoSchema = Type.Object(
  {
    ChannelMappings: Type.Optional(Type.Union([Type.Array(NameValuePairSchema), Type.Null()])),
    Country: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    EnableAllTuners: Type.Optional(Type.Boolean()),
    EnabledTuners: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    Id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    KidsCategories: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    ListingsId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    MovieCategories: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    MoviePrefix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    NewsCategories: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    Password: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PreferredLanguage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    SportsCategories: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    Type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    UserAgent: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Username: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ZipCode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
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
  { ref: 'LiveTvServiceStatus' },
)

export type LiveTvServiceStatus = Static<typeof LiveTvServiceStatusSchema>

export const LiveTvServiceInfoSchema = Type.Object(
  {
    HasUpdateAvailable: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance has update available.',
      }),
    ),
    HomePageUrl: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the home page URL.' }), Type.Null()]),
    ),
    IsVisible: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance is visible.',
      }),
    ),
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    Status: Type.Optional(LiveTvServiceStatusSchema),
    StatusMessage: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the status message.' }), Type.Null()]),
    ),
    Tuners: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    Version: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the version.' }), Type.Null()]),
    ),
  },
  { ref: 'LiveTvServiceInfo', additionalProperties: false, description: 'Class ServiceInfo.' },
)

export type LiveTvServiceInfo = Static<typeof LiveTvServiceInfoSchema>

export const LiveTvInfoSchema = Type.Object(
  {
    EnabledUsers: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), { description: 'Gets or sets the enabled users.' }),
        Type.Null(),
      ]),
    ),
    IsEnabled: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance is enabled.',
      }),
    ),
    Services: Type.Optional(
      Type.Union([
        Type.Array(LiveTvServiceInfoSchema, { description: 'Gets or sets the services.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'LiveTvInfo', additionalProperties: false },
)

export type LiveTvInfo = Static<typeof LiveTvInfoSchema>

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
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    Size: Type.Optional(Type.Integer({ description: 'Gets or sets the size.' })),
  },
  { ref: 'LogFile', additionalProperties: false },
)

export type LogFile = Static<typeof LogFileSchema>

export const MediaEncoderPathDtoSchema = Type.Object(
  {
    Path: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets media encoder path.' }), Type.Null()]),
    ),
    PathType: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets media encoder path type.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'MediaEncoderPathDto',
    additionalProperties: false,
    description: 'Media Encoder Path Dto.',
  },
)

export type MediaEncoderPathDto = Static<typeof MediaEncoderPathDtoSchema>

export const MediaPathDtoSchema = Type.Object(
  {
    Name: Type.String({ description: 'Gets or sets the name of the library.' }),
    Path: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the path to add.' }), Type.Null()]),
    ),
    PathInfo: Type.Optional(MediaPathInfoSchema),
  },
  { ref: 'MediaPathDto', additionalProperties: false, description: 'Media Path dto.' },
)

export type MediaPathDto = Static<typeof MediaPathDtoSchema>

export const MediaUpdateInfoDtoSchema = Type.Object(
  {
    Path: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets media path.' }), Type.Null()]),
    ),
    UpdateType: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Gets or sets media update type.\r\nCreated, Modified, Deleted.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'MediaUpdateInfoDto', additionalProperties: false, description: 'Media Update Info Dto.' },
)

export type MediaUpdateInfoDto = Static<typeof MediaUpdateInfoDtoSchema>

export const ParentalRatingSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    Value: Type.Optional(Type.Integer({ description: 'Gets or sets the value.' })),
  },
  { ref: 'ParentalRating', additionalProperties: false, description: 'Class ParentalRating.' },
)

export type ParentalRating = Static<typeof ParentalRatingSchema>

export const MetadataEditorInfoSchema = Type.Object(
  {
    ContentType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ContentTypeOptions: Type.Optional(Type.Union([Type.Array(NameValuePairSchema), Type.Null()])),
    Countries: Type.Optional(Type.Union([Type.Array(CountryInfoSchema), Type.Null()])),
    Cultures: Type.Optional(Type.Union([Type.Array(CultureDtoSchema), Type.Null()])),
    ExternalIdInfos: Type.Optional(Type.Union([Type.Array(ExternalIdInfoSchema), Type.Null()])),
    ParentalRatingOptions: Type.Optional(
      Type.Union([Type.Array(ParentalRatingSchema), Type.Null()]),
    ),
  },
  { ref: 'MetadataEditorInfo', additionalProperties: false },
)

export type MetadataEditorInfo = Static<typeof MetadataEditorInfoSchema>

export const MetadataOptionsSchema = Type.Object(
  {
    DisabledImageFetchers: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    DisabledMetadataFetchers: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    DisabledMetadataSavers: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    ImageFetcherOrder: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    ItemType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    LocalMetadataReaderOrder: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    MetadataFetcherOrder: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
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
    NewIndex: Type.Optional(Type.Integer({ description: 'Gets or sets the new position.' })),
    PlaylistItemId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Gets or sets the playlist identifier of the item.',
      }),
    ),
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
    IndexNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    IsAutomated: Type.Optional(Type.Boolean()),
    MetadataCountryCode: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the metadata country code.' }),
        Type.Null(),
      ]),
    ),
    MetadataLanguage: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the metadata language.' }),
        Type.Null(),
      ]),
    ),
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    ParentIndexNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Path: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the path.' }), Type.Null()]),
    ),
    PremiereDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    ProviderIds: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.String(), {
          description: 'Gets or sets the provider ids.',
        }),
        Type.Null(),
      ]),
    ),
    Year: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the year.' }), Type.Null()]),
    ),
  },
  { ref: 'MovieInfo', additionalProperties: false },
)

export type MovieInfo = Static<typeof MovieInfoSchema>

export const MovieInfoRemoteSearchQuerySchema = Type.Object(
  {
    IncludeDisabledProviders: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
    ItemId: Type.Optional(Type.String({ format: 'uuid' })),
    SearchInfo: Type.Optional(MovieInfoSchema),
    SearchProviderName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Will only search within the given provider when set.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'MovieInfoRemoteSearchQuery', additionalProperties: false },
)

export type MovieInfoRemoteSearchQuery = Static<typeof MovieInfoRemoteSearchQuerySchema>

export const MusicVideoInfoSchema = Type.Object(
  {
    Artists: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    IndexNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    IsAutomated: Type.Optional(Type.Boolean()),
    MetadataCountryCode: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the metadata country code.' }),
        Type.Null(),
      ]),
    ),
    MetadataLanguage: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the metadata language.' }),
        Type.Null(),
      ]),
    ),
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    ParentIndexNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Path: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the path.' }), Type.Null()]),
    ),
    PremiereDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    ProviderIds: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.String(), {
          description: 'Gets or sets the provider ids.',
        }),
        Type.Null(),
      ]),
    ),
    Year: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the year.' }), Type.Null()]),
    ),
  },
  { ref: 'MusicVideoInfo', additionalProperties: false },
)

export type MusicVideoInfo = Static<typeof MusicVideoInfoSchema>

export const MusicVideoInfoRemoteSearchQuerySchema = Type.Object(
  {
    IncludeDisabledProviders: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
    ItemId: Type.Optional(Type.String({ format: 'uuid' })),
    SearchInfo: Type.Optional(MusicVideoInfoSchema),
    SearchProviderName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Will only search within the given provider when set.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'MusicVideoInfoRemoteSearchQuery', additionalProperties: false },
)

export type MusicVideoInfoRemoteSearchQuery = Static<typeof MusicVideoInfoRemoteSearchQuerySchema>

export const NewGroupRequestDtoSchema = Type.Object(
  {
    GroupName: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the group name.' }), Type.Null()]),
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

export const NotificationLevelSchema = Type.Union(
  [Type.Literal('Normal'), Type.Literal('Warning'), Type.Literal('Error')],
  { ref: 'NotificationLevel' },
)

export type NotificationLevel = Static<typeof NotificationLevelSchema>

export const NotificationDtoSchema = Type.Object(
  {
    Date: Type.Optional(
      Type.String({ format: 'date-time', description: 'Gets or sets the notification date.' }),
    ),
    Description: Type.Optional(
      Type.Union([
        Type.String({
          description: "Gets or sets the notification's description. Defaults to an empty string.",
        }),
        Type.Null(),
      ]),
    ),
    Id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Gets or sets the notification ID. Defaults to an empty string.',
        }),
        Type.Null(),
      ]),
    ),
    IsRead: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether the notification has been read. Defaults to false.',
      }),
    ),
    Level: Type.Optional(NotificationLevelSchema),
    Name: Type.Optional(
      Type.Union([
        Type.String({
          description: "Gets or sets the notification's name. Defaults to an empty string.",
        }),
        Type.Null(),
      ]),
    ),
    Url: Type.Optional(
      Type.Union([
        Type.String({
          description: "Gets or sets the notification's URL. Defaults to an empty string.",
        }),
        Type.Null(),
      ]),
    ),
    UserId: Type.Optional(
      Type.Union([
        Type.String({
          description: "Gets or sets the notification's user ID. Defaults to an empty string.",
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'NotificationDto', additionalProperties: false, description: 'The notification DTO.' },
)

export type NotificationDto = Static<typeof NotificationDtoSchema>

export const NotificationResultDtoSchema = Type.Object(
  {
    Notifications: Type.Optional(
      Type.Union([
        Type.Array(NotificationDtoSchema, {
          description: 'Gets or sets the current page of notifications.',
        }),
        Type.Null(),
      ]),
    ),
    TotalRecordCount: Type.Optional(
      Type.Integer({ description: 'Gets or sets the total number of notifications.' }),
    ),
  },
  {
    ref: 'NotificationResultDto',
    additionalProperties: false,
    description: 'A list of notifications with the total record count for pagination.',
  },
)

export type NotificationResultDto = Static<typeof NotificationResultDtoSchema>

export const NotificationTypeInfoSchema = Type.Object(
  {
    Category: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Enabled: Type.Optional(Type.Boolean()),
    IsBasedOnUserEvent: Type.Optional(Type.Boolean()),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'NotificationTypeInfo', additionalProperties: false },
)

export type NotificationTypeInfo = Static<typeof NotificationTypeInfoSchema>

export const NotificationsSummaryDtoSchema = Type.Object(
  {
    MaxUnreadNotificationLevel: Type.Optional(NotificationLevelSchema),
    UnreadCount: Type.Optional(
      Type.Integer({ description: 'Gets or sets the number of unread notifications.' }),
    ),
  },
  {
    ref: 'NotificationsSummaryDto',
    additionalProperties: false,
    description: 'The notification summary DTO.',
  },
)

export type NotificationsSummaryDto = Static<typeof NotificationsSummaryDtoSchema>

export const ObjectGroupUpdateSchema = Type.Object(
  {
    Data: Type.Optional(
      Type.Union([Type.Any({ description: 'Gets the update data.', readOnly: true }), Type.Null()]),
    ),
    GroupId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets the group identifier.', readOnly: true }),
    ),
    Type: Type.Optional(GroupUpdateTypeSchema),
  },
  { ref: 'ObjectGroupUpdate', additionalProperties: false, description: 'Class GroupUpdate.' },
)

export type ObjectGroupUpdate = Static<typeof ObjectGroupUpdateSchema>

export const OpenLiveStreamDtoSchema = Type.Object(
  {
    AudioStreamIndex: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the audio stream index.' }),
        Type.Null(),
      ]),
    ),
    DeviceProfile: Type.Optional(DeviceProfileSchema),
    DirectPlayProtocols: Type.Optional(
      Type.Union([
        Type.Array(MediaProtocolSchema, { description: 'Gets or sets the device play protocols.' }),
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
          description: 'Gets or sets a value indicating whether to enale direct stream.',
        }),
        Type.Null(),
      ]),
    ),
    ItemId: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'Gets or sets the item id.' }),
        Type.Null(),
      ]),
    ),
    MaxAudioChannels: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the max audio channels.' }),
        Type.Null(),
      ]),
    ),
    MaxStreamingBitrate: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the max streaming bitrate.' }),
        Type.Null(),
      ]),
    ),
    OpenToken: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the open token.' }), Type.Null()]),
    ),
    PlaySessionId: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the play session id.' }), Type.Null()]),
    ),
    StartTimeTicks: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the start time in ticks.' }),
        Type.Null(),
      ]),
    ),
    SubtitleStreamIndex: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the subtitle stream index.' }),
        Type.Null(),
      ]),
    ),
    UserId: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'Gets or sets the user id.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'OpenLiveStreamDto', additionalProperties: false, description: 'Open live stream dto.' },
)

export type OpenLiveStreamDto = Static<typeof OpenLiveStreamDtoSchema>

export const VersionInfoSchema = Type.Object(
  {
    VersionNumber: Type.Optional(VersionSchema),
    changelog: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the changelog for this version.' }),
        Type.Null(),
      ]),
    ),
    checksum: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets a checksum for the binary.' }),
        Type.Null(),
      ]),
    ),
    repositoryName: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the repository name.' }), Type.Null()]),
    ),
    repositoryUrl: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the repository url.' }), Type.Null()]),
    ),
    sourceUrl: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the source URL.' }), Type.Null()]),
    ),
    targetAbi: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the ABI that this version was built against.' }),
        Type.Null(),
      ]),
    ),
    timestamp: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets a timestamp of when the binary was built.' }),
        Type.Null(),
      ]),
    ),
    version: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the version.' }), Type.Null()]),
    ),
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
    category: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the category.' }), Type.Null()]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Gets or sets a long description of the plugin containing features or helpful explanations.',
        }),
        Type.Null(),
      ]),
    ),
    guid: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Gets or sets the guid of the assembly associated with this plugin.\r\nThis is used to identify the proper item for automatic updates.',
        }),
        Type.Null(),
      ]),
    ),
    imageUrl: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the image url for the package.' }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    overview: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets a short overview of what the plugin does.' }),
        Type.Null(),
      ]),
    ),
    owner: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the owner.' }), Type.Null()]),
    ),
    versions: Type.Optional(
      Type.Union([
        Type.Array(VersionInfoSchema, { description: 'Gets or sets the versions.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'PackageInfo', additionalProperties: false, description: 'Class PackageInfo.' },
)

export type PackageInfo = Static<typeof PackageInfoSchema>

export const PathSubstitutionSchema = Type.Object(
  {
    From: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the value to substitute.' }),
        Type.Null(),
      ]),
    ),
    To: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the value to substitution with.' }),
        Type.Null(),
      ]),
    ),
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
    IndexNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    IsAutomated: Type.Optional(Type.Boolean()),
    MetadataCountryCode: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the metadata country code.' }),
        Type.Null(),
      ]),
    ),
    MetadataLanguage: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the metadata language.' }),
        Type.Null(),
      ]),
    ),
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    ParentIndexNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Path: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the path.' }), Type.Null()]),
    ),
    PremiereDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    ProviderIds: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.String(), {
          description: 'Gets or sets the provider ids.',
        }),
        Type.Null(),
      ]),
    ),
    Year: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the year.' }), Type.Null()]),
    ),
  },
  { ref: 'PersonLookupInfo', additionalProperties: false },
)

export type PersonLookupInfo = Static<typeof PersonLookupInfoSchema>

export const PersonLookupInfoRemoteSearchQuerySchema = Type.Object(
  {
    IncludeDisabledProviders: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
    ItemId: Type.Optional(Type.String({ format: 'uuid' })),
    SearchInfo: Type.Optional(PersonLookupInfoSchema),
    SearchProviderName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Will only search within the given provider when set.' }),
        Type.Null(),
      ]),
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
      Type.Union([
        Type.Array(Type.String(), { description: 'Gets or sets the users reset.' }),
        Type.Null(),
      ]),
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
    AudioStreamIndex: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ControllingUserId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the controlling user identifier.' }),
    ),
    ItemIds: Type.Optional(
      Type.Union([
        Type.Array(Type.String({ format: 'uuid' }), { description: 'Gets or sets the item ids.' }),
        Type.Null(),
      ]),
    ),
    MediaSourceId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PlayCommand: Type.Optional(PlayCommandSchema),
    StartIndex: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    StartPositionTicks: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Gets or sets the start position ticks that the first item should be played at.',
        }),
        Type.Null(),
      ]),
    ),
    SubtitleStreamIndex: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'PlayRequest', additionalProperties: false, description: 'Class PlayRequest.' },
)

export type PlayRequest = Static<typeof PlayRequestSchema>

export const PlayRequestDtoSchema = Type.Object(
  {
    PlayingItemPosition: Type.Optional(
      Type.Integer({ description: 'Gets or sets the position of the playing item in the queue.' }),
    ),
    PlayingQueue: Type.Optional(
      Type.Union([
        Type.Array(Type.String({ format: 'uuid' }), {
          description: 'Gets or sets the playing queue.',
        }),
        Type.Null(),
      ]),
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
  { ref: 'PlaybackErrorCode' },
)

export type PlaybackErrorCode = Static<typeof PlaybackErrorCodeSchema>

export const PlaybackInfoDtoSchema = Type.Object(
  {
    AllowAudioStreamCopy: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Gets or sets a value indicating whether to allow audio stream copy.',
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
    AudioStreamIndex: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the audio stream index.' }),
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
    DeviceProfile: Type.Optional(DeviceProfileSchema),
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
    LiveStreamId: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the live stream id.' }), Type.Null()]),
    ),
    MaxAudioChannels: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the max audio channels.' }),
        Type.Null(),
      ]),
    ),
    MaxStreamingBitrate: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the max streaming bitrate.' }),
        Type.Null(),
      ]),
    ),
    MediaSourceId: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the media source id.' }), Type.Null()]),
    ),
    StartTimeTicks: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the start time in ticks.' }),
        Type.Null(),
      ]),
    ),
    SubtitleStreamIndex: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the subtitle stream index.' }),
        Type.Null(),
      ]),
    ),
    UserId: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'Gets or sets the playback userId.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'PlaybackInfoDto', additionalProperties: false, description: 'Plabyback info dto.' },
)

export type PlaybackInfoDto = Static<typeof PlaybackInfoDtoSchema>

export const PlaybackInfoResponseSchema = Type.Object(
  {
    ErrorCode: Type.Optional(PlaybackErrorCodeSchema),
    MediaSources: Type.Optional(
      Type.Union([
        Type.Array(MediaSourceInfoSchema, { description: 'Gets or sets the media sources.' }),
        Type.Null(),
      ]),
    ),
    PlaySessionId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the play session identifier.' }),
        Type.Null(),
      ]),
    ),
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
    AspectRatio: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    AudioStreamIndex: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the index of the audio stream.' }),
        Type.Null(),
      ]),
    ),
    Brightness: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    CanSeek: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance can seek.',
      }),
    ),
    IsMuted: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance is muted.',
      }),
    ),
    IsPaused: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance is paused.',
      }),
    ),
    Item: Type.Optional(BaseItemDtoSchema),
    ItemId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the item identifier.' }),
    ),
    LiveStreamId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the live stream identifier.' }),
        Type.Null(),
      ]),
    ),
    MediaSourceId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the media version identifier.' }),
        Type.Null(),
      ]),
    ),
    NowPlayingQueue: Type.Optional(Type.Union([Type.Array(QueueItemSchema), Type.Null()])),
    PlayMethod: Type.Optional(PlayMethodSchema),
    PlaySessionId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the play session identifier.' }),
        Type.Null(),
      ]),
    ),
    PlaybackStartTimeTicks: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PlaylistItemId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PositionTicks: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the position ticks.' }), Type.Null()]),
    ),
    RepeatMode: Type.Optional(RepeatModeSchema),
    SessionId: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the session id.' }), Type.Null()]),
    ),
    SubtitleStreamIndex: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the index of the subtitle stream.' }),
        Type.Null(),
      ]),
    ),
    VolumeLevel: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the volume level.' }), Type.Null()]),
    ),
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
    AspectRatio: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    AudioStreamIndex: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the index of the audio stream.' }),
        Type.Null(),
      ]),
    ),
    Brightness: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    CanSeek: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance can seek.',
      }),
    ),
    IsMuted: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance is muted.',
      }),
    ),
    IsPaused: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance is paused.',
      }),
    ),
    Item: Type.Optional(BaseItemDtoSchema),
    ItemId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the item identifier.' }),
    ),
    LiveStreamId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the live stream identifier.' }),
        Type.Null(),
      ]),
    ),
    MediaSourceId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the media version identifier.' }),
        Type.Null(),
      ]),
    ),
    NowPlayingQueue: Type.Optional(Type.Union([Type.Array(QueueItemSchema), Type.Null()])),
    PlayMethod: Type.Optional(PlayMethodSchema),
    PlaySessionId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the play session identifier.' }),
        Type.Null(),
      ]),
    ),
    PlaybackStartTimeTicks: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PlaylistItemId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PositionTicks: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the position ticks.' }), Type.Null()]),
    ),
    RepeatMode: Type.Optional(RepeatModeSchema),
    SessionId: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the session id.' }), Type.Null()]),
    ),
    SubtitleStreamIndex: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the index of the subtitle stream.' }),
        Type.Null(),
      ]),
    ),
    VolumeLevel: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the volume level.' }), Type.Null()]),
    ),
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
    Failed: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether this MediaBrowser.Model.Session.PlaybackStopInfo is failed.',
      }),
    ),
    Item: Type.Optional(BaseItemDtoSchema),
    ItemId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the item identifier.' }),
    ),
    LiveStreamId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the live stream identifier.' }),
        Type.Null(),
      ]),
    ),
    MediaSourceId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the media version identifier.' }),
        Type.Null(),
      ]),
    ),
    NextMediaType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    NowPlayingQueue: Type.Optional(Type.Union([Type.Array(QueueItemSchema), Type.Null()])),
    PlaySessionId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the play session identifier.' }),
        Type.Null(),
      ]),
    ),
    PlaylistItemId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PositionTicks: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the position ticks.' }), Type.Null()]),
    ),
    SessionId: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the session id.' }), Type.Null()]),
    ),
  },
  { ref: 'PlaybackStopInfo', additionalProperties: false, description: 'Class PlaybackStopInfo.' },
)

export type PlaybackStopInfo = Static<typeof PlaybackStopInfoSchema>

export const PlaylistCreationResultSchema = Type.Object(
  { Id: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])) },
  { ref: 'PlaylistCreationResult', additionalProperties: false },
)

export type PlaylistCreationResult = Static<typeof PlaylistCreationResultSchema>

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
    ControllingUserId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the controlling user identifier.' }),
        Type.Null(),
      ]),
    ),
    SeekPositionTicks: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'PlaystateRequest', additionalProperties: false },
)

export type PlaystateRequest = Static<typeof PlaystateRequestSchema>

export const PluginStatusSchema = Type.Union(
  [
    Type.Literal('Active'),
    Type.Literal('Restart'),
    Type.Literal('Deleted'),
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
    CanUninstall: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether the plugin can be uninstalled.',
      }),
    ),
    ConfigurationFileName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the name of the configuration file.' }),
        Type.Null(),
      ]),
    ),
    Description: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the description.' }), Type.Null()]),
    ),
    HasImage: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this plugin has a valid image.',
      }),
    ),
    Id: Type.Optional(Type.String({ format: 'uuid', description: 'Gets or sets the unique id.' })),
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    Status: Type.Optional(PluginStatusSchema),
    Version: Type.Optional(VersionSchema),
  },
  {
    ref: 'PluginInfo',
    additionalProperties: false,
    description:
      'This is a serializable stub class that is used by the api to provide information about installed plugins.',
  },
)

export type PluginInfo = Static<typeof PluginInfoSchema>

export const PluginSecurityInfoSchema = Type.Object(
  {
    IsMbSupporter: Type.Optional(
      Type.Boolean({ description: 'Gets or sets a value indicating whether is mb supporter.' }),
    ),
    SupporterKey: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the supporter key.' }), Type.Null()]),
    ),
  },
  { ref: 'PluginSecurityInfo', additionalProperties: false, description: 'Plugin security info.' },
)

export type PluginSecurityInfo = Static<typeof PluginSecurityInfoSchema>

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
    detail: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    instance: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    status: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ProblemDetails', additionalProperties: Type.Any() },
)

export type ProblemDetails = Static<typeof ProblemDetailsSchema>

export const PublicSystemInfoSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the id.' }), Type.Null()]),
    ),
    LocalAddress: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the local address.' }), Type.Null()]),
    ),
    OperatingSystem: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the operating system.' }), Type.Null()]),
    ),
    ProductName: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Gets or sets the product name. This is the AssemblyProduct name.',
        }),
        Type.Null(),
      ]),
    ),
    ServerName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the name of the server.' }),
        Type.Null(),
      ]),
    ),
    StartupWizardCompleted: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Gets or sets a value indicating whether the startup wizard is completed.',
        }),
        Type.Null(),
      ]),
    ),
    Version: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the server version.' }), Type.Null()]),
    ),
  },
  { ref: 'PublicSystemInfo', additionalProperties: false },
)

export type PublicSystemInfo = Static<typeof PublicSystemInfoSchema>

export const QueryFiltersSchema = Type.Object(
  {
    Genres: Type.Optional(Type.Union([Type.Array(NameGuidPairSchema), Type.Null()])),
    Tags: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
  },
  { ref: 'QueryFilters', additionalProperties: false },
)

export type QueryFilters = Static<typeof QueryFiltersSchema>

export const QueryFiltersLegacySchema = Type.Object(
  {
    Genres: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    OfficialRatings: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    Tags: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    Years: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
  },
  { ref: 'QueryFiltersLegacy', additionalProperties: false },
)

export type QueryFiltersLegacy = Static<typeof QueryFiltersLegacySchema>

export const QueueRequestDtoSchema = Type.Object(
  {
    ItemIds: Type.Optional(
      Type.Union([
        Type.Array(Type.String({ format: 'uuid' }), {
          description: 'Gets or sets the items to enqueue.',
        }),
        Type.Null(),
      ]),
    ),
    Mode: Type.Optional(GroupQueueModeSchema),
  },
  { ref: 'QueueRequestDto', additionalProperties: false, description: 'Class QueueRequestDto.' },
)

export type QueueRequestDto = Static<typeof QueueRequestDtoSchema>

export const QuickConnectDtoSchema = Type.Object(
  { Token: Type.String({ description: 'Gets or sets the quick connect token.' }) },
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
        description: 'Gets a value indicating whether this request is authorized.',
        readOnly: true,
      }),
    ),
    Authentication: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the private access token.' }),
        Type.Null(),
      ]),
    ),
    Code: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Gets or sets the user facing code used so the user can quickly differentiate this request from others.',
        }),
        Type.Null(),
      ]),
    ),
    DateAdded: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Gets or sets the DateTime that this request was created.',
        }),
        Type.Null(),
      ]),
    ),
    Error: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets an error message.' }), Type.Null()]),
    ),
    Secret: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Gets or sets the secret value used to uniquely identify this request. Can be used to retrieve authentication information.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'QuickConnectResult',
    additionalProperties: false,
    description: 'Stores the result of an incoming quick connect request.',
  },
)

export type QuickConnectResult = Static<typeof QuickConnectResultSchema>

export const QuickConnectStateSchema = Type.Union(
  [Type.Literal('Unavailable'), Type.Literal('Available'), Type.Literal('Active')],
  { ref: 'QuickConnectState', description: 'Quick connect state.' },
)

export type QuickConnectState = Static<typeof QuickConnectStateSchema>

export const RatingTypeSchema = Type.Union([Type.Literal('Score'), Type.Literal('Likes')], {
  ref: 'RatingType',
})

export type RatingType = Static<typeof RatingTypeSchema>

export const ReadyRequestDtoSchema = Type.Object(
  {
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
    PositionTicks: Type.Optional(Type.Integer({ description: 'Gets or sets the position ticks.' })),
    When: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Gets or sets when the request has been made by the client.',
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
    BaselineItemName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    CategoryId: Type.Optional(Type.String({ format: 'uuid' })),
    Items: Type.Optional(Type.Union([Type.Array(BaseItemDtoSchema), Type.Null()])),
    RecommendationType: Type.Optional(RecommendationTypeSchema),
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
    CommunityRating: Type.Optional(
      Type.Union([Type.Number({ description: 'Gets or sets the community rating.' }), Type.Null()]),
    ),
    Height: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the height.' }), Type.Null()]),
    ),
    Language: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the language.' }), Type.Null()]),
    ),
    ProviderName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the name of the provider.' }),
        Type.Null(),
      ]),
    ),
    RatingType: Type.Optional(RatingTypeSchema),
    ThumbnailUrl: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets a url used for previewing a smaller version.' }),
        Type.Null(),
      ]),
    ),
    Type: Type.Optional(ImageTypeSchema),
    Url: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the URL.' }), Type.Null()]),
    ),
    VoteCount: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the vote count.' }), Type.Null()]),
    ),
    Width: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the width.' }), Type.Null()]),
    ),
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
    Providers: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), { description: 'Gets or sets the providers.' }),
        Type.Null(),
      ]),
    ),
    TotalRecordCount: Type.Optional(
      Type.Integer({ description: 'Gets or sets the total record count.' }),
    ),
  },
  {
    ref: 'RemoteImageResult',
    additionalProperties: false,
    description: 'Class RemoteImageResult.',
  },
)

export type RemoteImageResult = Static<typeof RemoteImageResultSchema>

export const RemoteSearchResultSchema = Type.Cyclic(
  {
    RemoteSearchResultSchema: Type.Object(
      {
        AlbumArtist: Type.Optional(Type.Ref('RemoteSearchResultSchema')),
        Artists: Type.Optional(
          Type.Union([Type.Array(Type.Ref('RemoteSearchResultSchema')), Type.Null()]),
        ),
        ImageUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        IndexNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
        IndexNumberEnd: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
        Name: Type.Optional(
          Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
        ),
        Overview: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        ParentIndexNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
        PremiereDate: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        ProductionYear: Type.Optional(
          Type.Union([Type.Integer({ description: 'Gets or sets the year.' }), Type.Null()]),
        ),
        ProviderIds: Type.Optional(
          Type.Union([
            Type.Record(Type.String(), Type.String(), {
              description: 'Gets or sets the provider ids.',
            }),
            Type.Null(),
          ]),
        ),
        SearchProviderName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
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
    Author: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Comment: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    CommunityRating: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    DateCreated: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    DownloadCount: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Format: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    IsHashMatch: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ProviderName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ThreeLetterISOLanguageName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'RemoteSubtitleInfo', additionalProperties: false },
)

export type RemoteSubtitleInfo = Static<typeof RemoteSubtitleInfoSchema>

export const RemoveFromPlaylistRequestDtoSchema = Type.Object(
  {
    PlaylistItemIds: Type.Optional(
      Type.Union([
        Type.Array(Type.String({ format: 'uuid' }), {
          description: 'Gets or sets the playlist identifiers ot the items.',
        }),
        Type.Null(),
      ]),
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
    Enabled: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether the repository is enabled.',
      }),
    ),
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    Url: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the URL.' }), Type.Null()]),
    ),
  },
  { ref: 'RepositoryInfo', additionalProperties: false, description: 'Class RepositoryInfo.' },
)

export type RepositoryInfo = Static<typeof RepositoryInfoSchema>

export const SearchHintSchema = Type.Object(
  {
    Album: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the album.' }), Type.Null()]),
    ),
    AlbumArtist: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the album artist.' }), Type.Null()]),
    ),
    AlbumId: Type.Optional(Type.String({ format: 'uuid' })),
    Artists: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), { description: 'Gets or sets the artists.' }),
        Type.Null(),
      ]),
    ),
    BackdropImageItemId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the backdrop image item identifier.' }),
        Type.Null(),
      ]),
    ),
    BackdropImageTag: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the backdrop image tag.' }),
        Type.Null(),
      ]),
    ),
    ChannelId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the channel identifier.' }),
    ),
    ChannelName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the name of the channel.' }),
        Type.Null(),
      ]),
    ),
    EndDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    EpisodeCount: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the episode count.' }), Type.Null()]),
    ),
    Id: Type.Optional(Type.String({ format: 'uuid' })),
    IndexNumber: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the index number.' }), Type.Null()]),
    ),
    IsFolder: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    ItemId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the item id.' }),
    ),
    MatchedTerm: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the matched term.' }), Type.Null()]),
    ),
    MediaType: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the type of the media.' }),
        Type.Null(),
      ]),
    ),
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    ParentIndexNumber: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the parent index number.' }),
        Type.Null(),
      ]),
    ),
    PrimaryImageAspectRatio: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Gets or sets the primary image aspect ratio.' }),
        Type.Null(),
      ]),
    ),
    PrimaryImageTag: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the image tag.' }), Type.Null()]),
    ),
    ProductionYear: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the production year.' }), Type.Null()]),
    ),
    RunTimeTicks: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the run time ticks.' }), Type.Null()]),
    ),
    Series: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the series.' }), Type.Null()]),
    ),
    SongCount: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the song count.' }), Type.Null()]),
    ),
    StartDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    Status: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ThumbImageItemId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the thumb image item identifier.' }),
        Type.Null(),
      ]),
    ),
    ThumbImageTag: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the thumb image tag.' }), Type.Null()]),
    ),
    Type: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the type.' }), Type.Null()]),
    ),
  },
  { ref: 'SearchHint', additionalProperties: false, description: 'Class SearchHintResult.' },
)

export type SearchHint = Static<typeof SearchHintSchema>

export const SearchHintResultSchema = Type.Object(
  {
    SearchHints: Type.Optional(
      Type.Union([
        Type.Array(SearchHintSchema, { description: 'Gets or sets the search hints.' }),
        Type.Null(),
      ]),
    ),
    TotalRecordCount: Type.Optional(
      Type.Integer({ description: 'Gets or sets the total record count.' }),
    ),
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

export const SendCommandTypeSchema = Type.Union(
  [Type.Literal('Unpause'), Type.Literal('Pause'), Type.Literal('Stop'), Type.Literal('Seek')],
  { ref: 'SendCommandType', description: 'Enum SendCommandType.' },
)

export type SendCommandType = Static<typeof SendCommandTypeSchema>

export const SendCommandSchema = Type.Object(
  {
    Command: Type.Optional(SendCommandTypeSchema),
    EmittedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Gets the UTC time when this command has been emitted.',
        readOnly: true,
      }),
    ),
    GroupId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets the group identifier.', readOnly: true }),
    ),
    PlaylistItemId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Gets the playlist identifier of the playing item.',
        readOnly: true,
      }),
    ),
    PositionTicks: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets the position ticks.', readOnly: true }),
        Type.Null(),
      ]),
    ),
    When: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Gets or sets the UTC time when to execute the command.',
      }),
    ),
  },
  { ref: 'SendCommand', additionalProperties: false, description: 'Class SendCommand.' },
)

export type SendCommand = Static<typeof SendCommandSchema>

export const SeriesInfoSchema = Type.Object(
  {
    IndexNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    IsAutomated: Type.Optional(Type.Boolean()),
    MetadataCountryCode: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the metadata country code.' }),
        Type.Null(),
      ]),
    ),
    MetadataLanguage: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the metadata language.' }),
        Type.Null(),
      ]),
    ),
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    ParentIndexNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Path: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the path.' }), Type.Null()]),
    ),
    PremiereDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    ProviderIds: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.String(), {
          description: 'Gets or sets the provider ids.',
        }),
        Type.Null(),
      ]),
    ),
    Year: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the year.' }), Type.Null()]),
    ),
  },
  { ref: 'SeriesInfo', additionalProperties: false },
)

export type SeriesInfo = Static<typeof SeriesInfoSchema>

export const SeriesInfoRemoteSearchQuerySchema = Type.Object(
  {
    IncludeDisabledProviders: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
    ItemId: Type.Optional(Type.String({ format: 'uuid' })),
    SearchInfo: Type.Optional(SeriesInfoSchema),
    SearchProviderName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Will only search within the given provider when set.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'SeriesInfoRemoteSearchQuery', additionalProperties: false },
)

export type SeriesInfoRemoteSearchQuery = Static<typeof SeriesInfoRemoteSearchQuerySchema>

export const SeriesStatusSchema = Type.Union([Type.Literal('Continuing'), Type.Literal('Ended')], {
  ref: 'SeriesStatus',
  description: 'Enum SeriesStatus.',
})

export type SeriesStatus = Static<typeof SeriesStatusSchema>

export const SeriesTimerInfoDtoSchema = Type.Object(
  {
    ChannelId: Type.Optional(
      Type.String({ format: 'uuid', description: 'ChannelId of the recording.' }),
    ),
    ChannelName: Type.Optional(
      Type.Union([Type.String({ description: 'ChannelName of the recording.' }), Type.Null()]),
    ),
    ChannelPrimaryImageTag: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    DayPattern: Type.Optional(DayPatternSchema),
    Days: Type.Optional(
      Type.Union([
        Type.Array(DayOfWeekSchema, { description: 'Gets or sets the days.' }),
        Type.Null(),
      ]),
    ),
    EndDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'The end date of the recording, in UTC.' }),
    ),
    ExternalChannelId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the external channel identifier.' }),
        Type.Null(),
      ]),
    ),
    ExternalId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the external identifier.' }),
        Type.Null(),
      ]),
    ),
    ExternalProgramId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the external program identifier.' }),
        Type.Null(),
      ]),
    ),
    Id: Type.Optional(
      Type.Union([Type.String({ description: 'Id of the recording.' }), Type.Null()]),
    ),
    ImageTags: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.String(), { description: 'Gets or sets the image tags.' }),
        Type.Null(),
      ]),
    ),
    IsPostPaddingRequired: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether this instance is post padding required.',
      }),
    ),
    IsPrePaddingRequired: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether this instance is pre padding required.',
      }),
    ),
    KeepUntil: Type.Optional(KeepUntilSchema),
    KeepUpTo: Type.Optional(Type.Integer()),
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Name of the recording.' }), Type.Null()]),
    ),
    Overview: Type.Optional(
      Type.Union([Type.String({ description: 'Description of the recording.' }), Type.Null()]),
    ),
    ParentBackdropImageTags: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), { description: 'Gets or sets the parent backdrop image tags.' }),
        Type.Null(),
      ]),
    ),
    ParentBackdropItemId: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'If the item does not have any backdrops, this will hold the Id of the Parent that has one.',
        }),
        Type.Null(),
      ]),
    ),
    ParentPrimaryImageItemId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the parent primary image item identifier.' }),
        Type.Null(),
      ]),
    ),
    ParentPrimaryImageTag: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the parent primary image tag.' }),
        Type.Null(),
      ]),
    ),
    ParentThumbImageTag: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the parent thumb image tag.' }),
        Type.Null(),
      ]),
    ),
    ParentThumbItemId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the parent thumb item id.' }),
        Type.Null(),
      ]),
    ),
    PostPaddingSeconds: Type.Optional(
      Type.Integer({ description: 'Gets or sets the post padding seconds.' }),
    ),
    PrePaddingSeconds: Type.Optional(
      Type.Integer({ description: 'Gets or sets the pre padding seconds.' }),
    ),
    Priority: Type.Optional(Type.Integer({ description: 'Gets or sets the priority.' })),
    ProgramId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the program identifier.' }),
        Type.Null(),
      ]),
    ),
    RecordAnyChannel: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether [record any channel].',
      }),
    ),
    RecordAnyTime: Type.Optional(
      Type.Boolean({ description: 'Gets or sets a value indicating whether [record any time].' }),
    ),
    RecordNewOnly: Type.Optional(
      Type.Boolean({ description: 'Gets or sets a value indicating whether [record new only].' }),
    ),
    ServerId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the server identifier.' }),
        Type.Null(),
      ]),
    ),
    ServiceName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the name of the service.' }),
        Type.Null(),
      ]),
    ),
    SkipEpisodesInLibrary: Type.Optional(Type.Boolean()),
    StartDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'The start date of the recording, in UTC.' }),
    ),
    Type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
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
      Type.Union([
        Type.Array(SeriesTimerInfoDtoSchema, { description: 'Gets or sets the items.' }),
        Type.Null(),
      ]),
    ),
    StartIndex: Type.Optional(
      Type.Integer({ description: 'The index of the first record in Items.' }),
    ),
    TotalRecordCount: Type.Optional(
      Type.Integer({ description: 'The total number of records available.' }),
    ),
  },
  { ref: 'SeriesTimerInfoDtoQueryResult', additionalProperties: false },
)

export type SeriesTimerInfoDtoQueryResult = Static<typeof SeriesTimerInfoDtoQueryResultSchema>

export const ServerConfigurationSchema = Type.Object(
  {
    ActivityLogRetentionDays: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Gets or sets the number of days we should retain activity logs.',
        }),
        Type.Null(),
      ]),
    ),
    AutoDiscovery: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether Autodiscovery is enabled.',
      }),
    ),
    AutoDiscoveryTracing: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether Autodiscovery tracing is enabled.',
      }),
    ),
    BaseUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    CachePath: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the cache path.' }), Type.Null()]),
    ),
    CertificatePassword: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Gets or sets the password required to access the X.509 certificate data in the file specified by MediaBrowser.Model.Configuration.ServerConfiguration.CertificatePath.',
        }),
        Type.Null(),
      ]),
    ),
    CertificatePath: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Gets or sets the filesystem path of an X.509 certificate to use for SSL.',
        }),
        Type.Null(),
      ]),
    ),
    CodecsUsed: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    ContentTypes: Type.Optional(Type.Union([Type.Array(NameValuePairSchema), Type.Null()])),
    CorsHosts: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), { description: 'Gets or sets the cors hosts.' }),
        Type.Null(),
      ]),
    ),
    DisableLiveTvChannelUserDataName: Type.Optional(Type.Boolean()),
    DisablePluginImages: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether plugin image should be disabled.',
      }),
    ),
    DisplaySpecialsWithinSeasons: Type.Optional(Type.Boolean()),
    EnableCaseSensitiveItemIds: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether [enable case sensitive item ids].',
      }),
    ),
    EnableDashboardResponseCaching: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether [enable dashboard response caching].\r\nAllows potential contributors without visual studio to modify production dashboard code and test changes.',
      }),
    ),
    EnableExternalContentInSuggestions: Type.Optional(Type.Boolean()),
    EnableFolderView: Type.Optional(Type.Boolean()),
    EnableGroupingIntoCollections: Type.Optional(Type.Boolean()),
    EnableHttps: Type.Optional(
      Type.Boolean({ description: 'Gets or sets a value indicating whether to use HTTPS.' }),
    ),
    EnableIPV4: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether IPV4 capability is enabled.',
      }),
    ),
    EnableIPV6: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether IPV6 capability is enabled.',
      }),
    ),
    EnableMetrics: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether to enable prometheus metrics exporting.',
      }),
    ),
    EnableMultiSocketBinding: Type.Optional(
      Type.Boolean({
        description: 'Gets a value indicating whether multi-socket binding is available.',
        readOnly: true,
      }),
    ),
    EnableNewOmdbSupport: Type.Optional(Type.Boolean()),
    EnableNormalizedItemByNameIds: Type.Optional(Type.Boolean()),
    EnableRemoteAccess: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether access outside of the LAN is permitted.',
      }),
    ),
    EnableSSDPTracing: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether detailed ssdp logs are sent to the console/log.\r\n"Emby.Dlna": "Debug" must be set in logging.default.json for this property to work.',
      }),
    ),
    EnableSimpleArtistDetection: Type.Optional(Type.Boolean()),
    EnableSlowResponseWarning: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether slow server responses should be logged as a warning.',
      }),
    ),
    EnableUPnP: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether to enable automatic port forwarding.',
      }),
    ),
    GatewayMonitorPeriod: Type.Optional(
      Type.Integer({
        description:
          'Gets or sets the time (in seconds) between the pings of SSDP gateway monitor.',
      }),
    ),
    HDHomerunPortRange: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the ports that HDHomerun uses.' }),
        Type.Null(),
      ]),
    ),
    HttpServerPortNumber: Type.Optional(
      Type.Integer({ description: 'Gets or sets the HTTP server port number.' }),
    ),
    HttpsPortNumber: Type.Optional(
      Type.Integer({ description: 'Gets or sets the HTTPS server port number.' }),
    ),
    IgnoreVirtualInterfaces: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether address names that match MediaBrowser.Model.Configuration.ServerConfiguration.VirtualInterfaceNames should be Ignore for the purposes of binding.',
      }),
    ),
    ImageExtractionTimeoutMs: Type.Optional(Type.Integer()),
    ImageSavingConvention: Type.Optional(ImageSavingConventionSchema),
    IsPortAuthorized: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance is port authorized.',
      }),
    ),
    IsRemoteIPFilterBlacklist: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether <seealso cref="P:MediaBrowser.Model.Configuration.ServerConfiguration.RemoteIPFilter" /> contains a blacklist or a whitelist. Default is a whitelist.',
      }),
    ),
    IsStartupWizardCompleted: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance is first run.',
      }),
    ),
    KnownProxies: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), { description: 'Gets or sets the known proxies.' }),
        Type.Null(),
      ]),
    ),
    LibraryMetadataRefreshConcurrency: Type.Optional(
      Type.Integer({
        description: 'Gets or sets the how many metadata refreshes can run concurrently.',
      }),
    ),
    LibraryMonitorDelay: Type.Optional(
      Type.Integer({
        description:
          'Gets or sets the delay in seconds that we will wait after a file system change to try and discover what has been added/removed\r\nSome delay is necessary with some items because their creation is not atomic.  It involves the creation of several\r\ndifferent directories and files.',
      }),
    ),
    LibraryScanFanoutConcurrency: Type.Optional(
      Type.Integer({ description: 'Gets or sets the how the library scan fans out.' }),
    ),
    LocalNetworkAddresses: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            'Gets or sets the interface addresses which Jellyfin will bind to. If empty, all interfaces will be used.',
        }),
        Type.Null(),
      ]),
    ),
    LocalNetworkSubnets: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'Gets or sets the subnets that are deemed to make up the LAN.',
        }),
        Type.Null(),
      ]),
    ),
    LogFileRetentionDays: Type.Optional(
      Type.Integer({ description: 'Gets or sets the number of days we should retain log files.' }),
    ),
    MaxAudiobookResume: Type.Optional(
      Type.Integer({
        description:
          'Gets or sets the remaining minutes of a book that can be played while still saving playstate. If this percentage is crossed playstate will be reset to the beginning and the item will be marked watched.',
      }),
    ),
    MaxResumePct: Type.Optional(
      Type.Integer({
        description:
          'Gets or sets the maximum percentage of an item that can be played while still saving playstate. If this percentage is crossed playstate will be reset to the beginning and the item will be marked watched.',
      }),
    ),
    MetadataCountryCode: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the metadata country code.' }),
        Type.Null(),
      ]),
    ),
    MetadataNetworkPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    MetadataOptions: Type.Optional(Type.Union([Type.Array(MetadataOptionsSchema), Type.Null()])),
    MetadataPath: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the metadata path.' }), Type.Null()]),
    ),
    MinAudiobookResume: Type.Optional(
      Type.Integer({
        description:
          'Gets or sets the minimum minutes of a book that must be played in order for playstate to be updated.',
      }),
    ),
    MinResumeDurationSeconds: Type.Optional(
      Type.Integer({
        description:
          'Gets or sets the minimum duration that an item must have in order to be eligible for playstate updates..',
      }),
    ),
    MinResumePct: Type.Optional(
      Type.Integer({
        description:
          'Gets or sets the minimum percentage of an item that must be played in order for playstate to be updated.',
      }),
    ),
    PathSubstitutions: Type.Optional(Type.Union([Type.Array(PathSubstitutionSchema), Type.Null()])),
    PluginRepositories: Type.Optional(Type.Union([Type.Array(RepositoryInfoSchema), Type.Null()])),
    PreferredMetadataLanguage: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the preferred metadata language.' }),
        Type.Null(),
      ]),
    ),
    PreviousVersion: Type.Optional(VersionSchema),
    PreviousVersionStr: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "Gets or sets the stringified PreviousVersion to be stored/loaded,\r\nbecause System.Version itself isn't xml-serializable.",
        }),
        Type.Null(),
      ]),
    ),
    PublicHttpsPort: Type.Optional(
      Type.Integer({ description: 'Gets or sets the public HTTPS port.' }),
    ),
    PublicPort: Type.Optional(
      Type.Integer({ description: 'Gets or sets the public mapped port.' }),
    ),
    PublishedServerUriBySubnet: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'Gets or sets PublishedServerUri to advertise for specific subnets.',
        }),
        Type.Null(),
      ]),
    ),
    QuickConnectAvailable: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether quick connect is available for use on this server.',
      }),
    ),
    RemoteClientBitrateLimit: Type.Optional(Type.Integer()),
    RemoteIPFilter: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            'Gets or sets the filter for remote IP connectivity. Used in conjuntion with <seealso cref="P:MediaBrowser.Model.Configuration.ServerConfiguration.IsRemoteIPFilterBlacklist" />.',
        }),
        Type.Null(),
      ]),
    ),
    RemoveOldPlugins: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether older plugins should automatically be deleted from the plugin folder.',
      }),
    ),
    RequireHttps: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether the server should force connections over HTTPS.',
      }),
    ),
    SSDPTracingFilter: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Gets or sets a value indicating whether an IP address is to be used to filter the detailed ssdp logs that are being sent to the console/log.\r\nIf the setting "Emby.Dlna": "Debug" msut be set in logging.default.json for this property to work.',
        }),
        Type.Null(),
      ]),
    ),
    SaveMetadataHidden: Type.Optional(Type.Boolean()),
    ServerName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    SkipDeserializationForBasicTypes: Type.Optional(Type.Boolean()),
    SlowResponseThresholdMs: Type.Optional(
      Type.Integer({
        description: 'Gets or sets the threshold for the slow response time warning in ms.',
      }),
    ),
    SortRemoveCharacters: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'Gets or sets characters to be removed from strings to create a sort name.',
        }),
        Type.Null(),
      ]),
    ),
    SortRemoveWords: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'Gets or sets words to be removed from strings to create a sort name.',
        }),
        Type.Null(),
      ]),
    ),
    SortReplaceCharacters: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            "Gets or sets characters to be replaced with a ' ' in strings to create a sort name.",
        }),
        Type.Null(),
      ]),
    ),
    TrustAllIP6Interfaces: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether all IPv6 interfaces should be treated as on the internal network.\r\nDepending on the address range implemented ULA ranges might not be used.',
      }),
    ),
    UDPPortRange: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets client udp port range.' }),
        Type.Null(),
      ]),
    ),
    UDPSendCount: Type.Optional(
      Type.Integer({ description: 'Gets or sets the number of times SSDP UDP messages are sent.' }),
    ),
    UDPSendDelay: Type.Optional(
      Type.Integer({
        description: 'Gets or sets the delay between each groups of SSDP messages (in ms).',
      }),
    ),
    UICulture: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    UPnPCreateHttpPortMap: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether the http port should be mapped as part of UPnP automatic port forwarding.',
      }),
    ),
    UninstalledPlugins: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    VirtualInterfaceNames: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Gets or sets a value indicating the interfaces that should be ignored. The list can be comma separated. <seealso cref="P:MediaBrowser.Model.Configuration.ServerConfiguration.IgnoreVirtualInterfaces" />.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'ServerConfiguration',
    additionalProperties: false,
    description: 'Represents the server configuration.',
  },
)

export type ServerConfiguration = Static<typeof ServerConfigurationSchema>

export const SetChannelMappingDtoSchema = Type.Object(
  {
    ProviderChannelId: Type.String({ description: 'Gets or sets the provider channel id.' }),
    ProviderId: Type.String({ description: 'Gets or sets the provider id.' }),
    TunerChannelId: Type.String({ description: 'Gets or sets the tuner channel id.' }),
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
    Id: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets view option id.' }), Type.Null()]),
    ),
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets view option name.' }), Type.Null()]),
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
    UICulture: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets UI language culture.' }), Type.Null()]),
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
    EnableAutomaticPortMapping: Type.Boolean({
      description: 'Gets or sets a value indicating whether enable automatic port mapping.',
    }),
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
    CachePath: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the cache path.' }), Type.Null()]),
    ),
    CanLaunchWebBrowser: Type.Optional(Type.Boolean()),
    CanSelfRestart: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance can self restart.',
      }),
    ),
    CompletedInstallations: Type.Optional(
      Type.Union([
        Type.Array(InstallationInfoSchema, {
          description: 'Gets or sets the completed installations.',
        }),
        Type.Null(),
      ]),
    ),
    EncoderLocation: Type.Optional(FFmpegLocationSchema),
    HasPendingRestart: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance has pending restart.',
      }),
    ),
    HasUpdateAvailable: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance has update available.',
      }),
    ),
    Id: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the id.' }), Type.Null()]),
    ),
    InternalMetadataPath: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the internal metadata path.' }),
        Type.Null(),
      ]),
    ),
    IsShuttingDown: Type.Optional(Type.Boolean()),
    ItemsByNamePath: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the items by name path.' }),
        Type.Null(),
      ]),
    ),
    LocalAddress: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the local address.' }), Type.Null()]),
    ),
    LogPath: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the log path.' }), Type.Null()]),
    ),
    OperatingSystem: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the operating system.' }), Type.Null()]),
    ),
    OperatingSystemDisplayName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the display name of the operating system.' }),
        Type.Null(),
      ]),
    ),
    PackageName: Type.Optional(
      Type.Union([Type.String({ description: 'Get or sets the package name.' }), Type.Null()]),
    ),
    ProductName: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Gets or sets the product name. This is the AssemblyProduct name.',
        }),
        Type.Null(),
      ]),
    ),
    ProgramDataPath: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the program data path.' }),
        Type.Null(),
      ]),
    ),
    ServerName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the name of the server.' }),
        Type.Null(),
      ]),
    ),
    StartupWizardCompleted: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Gets or sets a value indicating whether the startup wizard is completed.',
        }),
        Type.Null(),
      ]),
    ),
    SupportsLibraryMonitor: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether [supports library monitor].',
      }),
    ),
    SystemArchitecture: Type.Optional(ArchitectureSchema),
    TranscodingTempPath: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the transcode path.' }), Type.Null()]),
    ),
    Version: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the server version.' }), Type.Null()]),
    ),
    WebPath: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the web UI resources path.' }),
        Type.Null(),
      ]),
    ),
    WebSocketPortNumber: Type.Optional(
      Type.Integer({ description: 'Gets or sets the web socket port number.' }),
    ),
  },
  { ref: 'SystemInfo', additionalProperties: false, description: 'Class SystemInfo.' },
)

export type SystemInfo = Static<typeof SystemInfoSchema>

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
    EndTimeUtc: Type.Optional(
      Type.String({ format: 'date-time', description: 'Gets or sets the end time UTC.' }),
    ),
    ErrorMessage: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the error message.' }), Type.Null()]),
    ),
    Id: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the id.' }), Type.Null()]),
    ),
    Key: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the key.' }), Type.Null()]),
    ),
    LongErrorMessage: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the long error message.' }),
        Type.Null(),
      ]),
    ),
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    StartTimeUtc: Type.Optional(
      Type.String({ format: 'date-time', description: 'Gets or sets the start time UTC.' }),
    ),
    Status: Type.Optional(TaskCompletionStatusSchema),
  },
  { ref: 'TaskResult', additionalProperties: false, description: 'Class TaskExecutionInfo.' },
)

export type TaskResult = Static<typeof TaskResultSchema>

export const TaskStateSchema = Type.Union(
  [Type.Literal('Idle'), Type.Literal('Cancelling'), Type.Literal('Running')],
  { ref: 'TaskState', description: 'Enum TaskState.' },
)

export type TaskState = Static<typeof TaskStateSchema>

export const TaskTriggerInfoSchema = Type.Object(
  {
    DayOfWeek: Type.Optional(DayOfWeekSchema),
    IntervalTicks: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the interval.' }), Type.Null()]),
    ),
    MaxRuntimeTicks: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the maximum runtime ticks.' }),
        Type.Null(),
      ]),
    ),
    TimeOfDayTicks: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the time of day.' }), Type.Null()]),
    ),
    Type: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the type.' }), Type.Null()]),
    ),
  },
  { ref: 'TaskTriggerInfo', additionalProperties: false, description: 'Class TaskTriggerInfo.' },
)

export type TaskTriggerInfo = Static<typeof TaskTriggerInfoSchema>

export const TaskInfoSchema = Type.Object(
  {
    Category: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the category.' }), Type.Null()]),
    ),
    CurrentProgressPercentage: Type.Optional(
      Type.Union([Type.Number({ description: 'Gets or sets the progress.' }), Type.Null()]),
    ),
    Description: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the description.' }), Type.Null()]),
    ),
    Id: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the id.' }), Type.Null()]),
    ),
    IsHidden: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance is hidden.',
      }),
    ),
    Key: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the key.' }), Type.Null()]),
    ),
    LastExecutionResult: Type.Optional(TaskResultSchema),
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    State: Type.Optional(TaskStateSchema),
    Triggers: Type.Optional(
      Type.Union([
        Type.Array(TaskTriggerInfoSchema, { description: 'Gets or sets the triggers.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'TaskInfo', additionalProperties: false, description: 'Class TaskInfo.' },
)

export type TaskInfo = Static<typeof TaskInfoSchema>

export const TimerEventInfoSchema = Type.Object(
  {
    Id: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
    ProgramId: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
  },
  { ref: 'TimerEventInfo', additionalProperties: false },
)

export type TimerEventInfo = Static<typeof TimerEventInfoSchema>

export const TimerInfoDtoSchema = Type.Object(
  {
    ChannelId: Type.Optional(
      Type.String({ format: 'uuid', description: 'ChannelId of the recording.' }),
    ),
    ChannelName: Type.Optional(
      Type.Union([Type.String({ description: 'ChannelName of the recording.' }), Type.Null()]),
    ),
    ChannelPrimaryImageTag: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    EndDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'The end date of the recording, in UTC.' }),
    ),
    ExternalChannelId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the external channel identifier.' }),
        Type.Null(),
      ]),
    ),
    ExternalId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the external identifier.' }),
        Type.Null(),
      ]),
    ),
    ExternalProgramId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the external program identifier.' }),
        Type.Null(),
      ]),
    ),
    ExternalSeriesTimerId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the external series timer identifier.' }),
        Type.Null(),
      ]),
    ),
    Id: Type.Optional(
      Type.Union([Type.String({ description: 'Id of the recording.' }), Type.Null()]),
    ),
    IsPostPaddingRequired: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether this instance is post padding required.',
      }),
    ),
    IsPrePaddingRequired: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether this instance is pre padding required.',
      }),
    ),
    KeepUntil: Type.Optional(KeepUntilSchema),
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Name of the recording.' }), Type.Null()]),
    ),
    Overview: Type.Optional(
      Type.Union([Type.String({ description: 'Description of the recording.' }), Type.Null()]),
    ),
    ParentBackdropImageTags: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), { description: 'Gets or sets the parent backdrop image tags.' }),
        Type.Null(),
      ]),
    ),
    ParentBackdropItemId: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'If the item does not have any backdrops, this will hold the Id of the Parent that has one.',
        }),
        Type.Null(),
      ]),
    ),
    PostPaddingSeconds: Type.Optional(
      Type.Integer({ description: 'Gets or sets the post padding seconds.' }),
    ),
    PrePaddingSeconds: Type.Optional(
      Type.Integer({ description: 'Gets or sets the pre padding seconds.' }),
    ),
    Priority: Type.Optional(Type.Integer({ description: 'Gets or sets the priority.' })),
    ProgramId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the program identifier.' }),
        Type.Null(),
      ]),
    ),
    ProgramInfo: Type.Optional(BaseItemDtoSchema),
    RunTimeTicks: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the run time ticks.' }), Type.Null()]),
    ),
    SeriesTimerId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the series timer identifier.' }),
        Type.Null(),
      ]),
    ),
    ServerId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the server identifier.' }),
        Type.Null(),
      ]),
    ),
    ServiceName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the name of the service.' }),
        Type.Null(),
      ]),
    ),
    StartDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'The start date of the recording, in UTC.' }),
    ),
    Status: Type.Optional(RecordingStatusSchema),
    Type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'TimerInfoDto', additionalProperties: false },
)

export type TimerInfoDto = Static<typeof TimerInfoDtoSchema>

export const TimerInfoDtoQueryResultSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Union([
        Type.Array(TimerInfoDtoSchema, { description: 'Gets or sets the items.' }),
        Type.Null(),
      ]),
    ),
    StartIndex: Type.Optional(
      Type.Integer({ description: 'The index of the first record in Items.' }),
    ),
    TotalRecordCount: Type.Optional(
      Type.Integer({ description: 'The total number of records available.' }),
    ),
  },
  { ref: 'TimerInfoDtoQueryResult', additionalProperties: false },
)

export type TimerInfoDtoQueryResult = Static<typeof TimerInfoDtoQueryResultSchema>

export const TrailerInfoSchema = Type.Object(
  {
    IndexNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    IsAutomated: Type.Optional(Type.Boolean()),
    MetadataCountryCode: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the metadata country code.' }),
        Type.Null(),
      ]),
    ),
    MetadataLanguage: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the metadata language.' }),
        Type.Null(),
      ]),
    ),
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    ParentIndexNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Path: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the path.' }), Type.Null()]),
    ),
    PremiereDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    ProviderIds: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.String(), {
          description: 'Gets or sets the provider ids.',
        }),
        Type.Null(),
      ]),
    ),
    Year: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the year.' }), Type.Null()]),
    ),
  },
  { ref: 'TrailerInfo', additionalProperties: false },
)

export type TrailerInfo = Static<typeof TrailerInfoSchema>

export const TrailerInfoRemoteSearchQuerySchema = Type.Object(
  {
    IncludeDisabledProviders: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
    ItemId: Type.Optional(Type.String({ format: 'uuid' })),
    SearchInfo: Type.Optional(TrailerInfoSchema),
    SearchProviderName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Will only search within the given provider when set.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'TrailerInfoRemoteSearchQuery', additionalProperties: false },
)

export type TrailerInfoRemoteSearchQuery = Static<typeof TrailerInfoRemoteSearchQuerySchema>

export const TunerHostInfoSchema = Type.Object(
  {
    AllowHWTranscoding: Type.Optional(Type.Boolean()),
    DeviceId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    EnableStreamLooping: Type.Optional(Type.Boolean()),
    FriendlyName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ImportFavoritesOnly: Type.Optional(Type.Boolean()),
    Source: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TunerCount: Type.Optional(Type.Integer()),
    Type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    UserAgent: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'TunerHostInfo', additionalProperties: false },
)

export type TunerHostInfo = Static<typeof TunerHostInfoSchema>

export const UpdateLibraryOptionsDtoSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the library item id.' }),
    ),
    LibraryOptions: Type.Optional(LibraryOptionsSchema),
  },
  {
    ref: 'UpdateLibraryOptionsDto',
    additionalProperties: false,
    description: 'Update library options dto.',
  },
)

export type UpdateLibraryOptionsDto = Static<typeof UpdateLibraryOptionsDtoSchema>

export const UpdateUserEasyPasswordSchema = Type.Object(
  {
    NewPassword: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the new sha1-hashed password.' }),
        Type.Null(),
      ]),
    ),
    NewPw: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the new password.' }), Type.Null()]),
    ),
    ResetPassword: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether to reset the password.',
      }),
    ),
  },
  {
    ref: 'UpdateUserEasyPassword',
    additionalProperties: false,
    description: 'The update user easy password request body.',
  },
)

export type UpdateUserEasyPassword = Static<typeof UpdateUserEasyPasswordSchema>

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
    Data: Type.String({ description: 'Gets or sets the subtitle data.' }),
    Format: Type.String({ description: 'Gets or sets the subtitle format.' }),
    IsForced: Type.Boolean({
      description: 'Gets or sets a value indicating whether the subtitle is forced.',
    }),
    Language: Type.String({ description: 'Gets or sets the subtitle language.' }),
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
        readOnly: true,
      }),
    ),
    ResponseTransmissionTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Gets the UTC time when response has been sent.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'UtcTimeResponse', additionalProperties: false, description: 'Class UtcTimeResponse.' },
)

export type UtcTimeResponse = Static<typeof UtcTimeResponseSchema>

export const ValidatePathDtoSchema = Type.Object(
  {
    IsFile: Type.Optional(
      Type.Union([Type.Boolean({ description: 'Gets or sets is path file.' }), Type.Null()]),
    ),
    Path: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the path.' }), Type.Null()]),
    ),
    ValidateWritable: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether validate if path is writable.',
      }),
    ),
  },
  { ref: 'ValidatePathDto', additionalProperties: false, description: 'Validate path object.' },
)

export type ValidatePathDto = Static<typeof ValidatePathDtoSchema>

export const VirtualFolderInfoSchema = Type.Object(
  {
    CollectionType: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the type of the collection.' }),
        Type.Null(),
      ]),
    ),
    ItemId: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the item identifier.' }), Type.Null()]),
    ),
    LibraryOptions: Type.Optional(LibraryOptionsSchema),
    Locations: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), { description: 'Gets or sets the locations.' }),
        Type.Null(),
      ]),
    ),
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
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

export const WakeOnLanInfoSchema = Type.Object(
  {
    MacAddress: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets the MAC address of the device.' }),
        Type.Null(),
      ]),
    ),
    Port: Type.Optional(Type.Integer({ description: 'Gets or sets the wake-on-LAN port.' })),
  },
  {
    ref: 'WakeOnLanInfo',
    additionalProperties: false,
    description: 'Provides the MAC address and port for wake-on-LAN functionality.',
  },
)

export type WakeOnLanInfo = Static<typeof WakeOnLanInfoSchema>

export const CustomAuthenticationSecurityScheme = {
  description: 'API key header parameter',
  in: 'header',
  name: 'X-Emby-Authorization',
  type: 'apiKey',
}
