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
    DayOfWeek: DynamicDayOfWeekSchema,
    EndHour: t.Number({ format: 'double', description: 'Gets or sets the end hour.' }),
    Id: t.Readonly(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the id of this instance.',
        readOnly: true,
      }),
    ),
    StartHour: t.Number({ format: 'double', description: 'Gets or sets the start hour.' }),
    UserId: t.Readonly(
      t.String({
        format: 'uuid',
        description: 'Gets or sets the id of the associated user.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: "An entity representing a user's access schedule." },
)

export const LogLevelSchema = t.UnionEnum(
  ['Trace', 'Debug', 'Information', 'Warning', 'Error', 'Critical', 'None'],
  { default: undefined },
)

export const ActivityLogEntrySchema = t.Object(
  {
    Date: t.Optional(t.Date({ description: 'Gets or sets the date.' })),
    Id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Gets or sets the identifier.',
      }),
    ),
    ItemId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the item identifier.' }), t.Null()]),
    ),
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    Overview: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the overview.' }), t.Null()]),
    ),
    Severity: t.Optional(LogLevelSchema),
    ShortOverview: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the short overview.' }), t.Null()]),
    ),
    Type: t.Optional(t.Union([t.String({ description: 'Gets or sets the type.' }), t.Null()])),
    UserId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets the user identifier.' }),
    ),
    UserPrimaryImageTag: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the user primary image tag.', deprecated: true }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const ActivityLogEntryQueryResultSchema = t.Object(
  {
    Items: t.Optional(
      t.Union([
        t.Array(ActivityLogEntrySchema, { description: 'Gets or sets the items.' }),
        t.Null(),
      ]),
    ),
    StartIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the first record in Items.',
      }),
    ),
    TotalRecordCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of records available.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const MediaPathInfoSchema = t.Object(
  {
    NetworkPath: t.Optional(t.Union([t.String(), t.Null()])),
    Path: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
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
    Type: t.Optional(ImageTypeSchema),
  },
  { additionalProperties: false },
)

export const TypeOptionsSchema = t.Object(
  {
    ImageFetcherOrder: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    ImageFetchers: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    ImageOptions: t.Optional(t.Union([t.Array(ImageOptionSchema), t.Null()])),
    MetadataFetcherOrder: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    MetadataFetchers: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    Type: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const LibraryOptionsSchema = t.Object(
  {
    AutomaticRefreshIntervalDays: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    DisabledLocalMetadataReaders: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    DisabledSubtitleFetchers: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    EnableAutomaticSeriesGrouping: t.Optional(t.Boolean()),
    EnableChapterImageExtraction: t.Optional(t.Boolean()),
    EnableEmbeddedEpisodeInfos: t.Optional(t.Boolean()),
    EnableEmbeddedTitles: t.Optional(t.Boolean()),
    EnableInternetProviders: t.Optional(t.Boolean()),
    EnablePhotos: t.Optional(t.Boolean()),
    EnableRealtimeMonitor: t.Optional(t.Boolean()),
    ExtractChapterImagesDuringLibraryScan: t.Optional(t.Boolean()),
    LocalMetadataReaderOrder: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    MetadataCountryCode: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the metadata country code.' }), t.Null()]),
    ),
    MetadataSavers: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    PathInfos: t.Optional(t.Union([t.Array(MediaPathInfoSchema), t.Null()])),
    PreferredMetadataLanguage: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the preferred metadata language.' }),
        t.Null(),
      ]),
    ),
    RequirePerfectSubtitleMatch: t.Optional(t.Boolean()),
    SaveLocalMetadata: t.Optional(t.Boolean()),
    SaveSubtitlesWithMedia: t.Optional(t.Boolean()),
    SeasonZeroDisplayName: t.Optional(t.Union([t.String(), t.Null()])),
    SkipSubtitlesIfAudioTrackMatches: t.Optional(t.Boolean()),
    SkipSubtitlesIfEmbeddedSubtitlesPresent: t.Optional(t.Boolean()),
    SubtitleDownloadLanguages: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    SubtitleFetcherOrder: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    TypeOptions: t.Optional(t.Union([t.Array(TypeOptionsSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const AddVirtualFolderDtoSchema = t.Object(
  { LibraryOptions: t.Optional(LibraryOptionsSchema) },
  { additionalProperties: false, description: 'Add virtual folder dto.' },
)

export const SongInfoSchema = t.Object(
  {
    Album: t.Optional(t.Union([t.String(), t.Null()])),
    AlbumArtists: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    Artists: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    IndexNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    IsAutomated: t.Optional(t.Boolean()),
    MetadataCountryCode: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the metadata country code.' }), t.Null()]),
    ),
    MetadataLanguage: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the metadata language.' }), t.Null()]),
    ),
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    ParentIndexNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    Path: t.Optional(t.Union([t.String({ description: 'Gets or sets the path.' }), t.Null()])),
    PremiereDate: t.Optional(t.Union([t.Date(), t.Null()])),
    ProviderIds: t.Optional(
      t.Union([
        t.Record(t.String(), t.String(), { description: 'Gets or sets the provider ids.' }),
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
  },
  { additionalProperties: false },
)

export const AlbumInfoSchema = t.Object(
  {
    AlbumArtists: t.Optional(
      t.Union([t.Array(t.String(), { description: 'Gets or sets the album artist.' }), t.Null()]),
    ),
    ArtistProviderIds: t.Optional(
      t.Union([
        t.Record(t.String(), t.String(), { description: 'Gets or sets the artist provider ids.' }),
        t.Null(),
      ]),
    ),
    IndexNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    IsAutomated: t.Optional(t.Boolean()),
    MetadataCountryCode: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the metadata country code.' }), t.Null()]),
    ),
    MetadataLanguage: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the metadata language.' }), t.Null()]),
    ),
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    ParentIndexNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    Path: t.Optional(t.Union([t.String({ description: 'Gets or sets the path.' }), t.Null()])),
    PremiereDate: t.Optional(t.Union([t.Date(), t.Null()])),
    ProviderIds: t.Optional(
      t.Union([
        t.Record(t.String(), t.String(), { description: 'Gets or sets the provider ids.' }),
        t.Null(),
      ]),
    ),
    SongInfos: t.Optional(t.Union([t.Array(SongInfoSchema), t.Null()])),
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
  },
  { additionalProperties: false },
)

export const AlbumInfoRemoteSearchQuerySchema = t.Object(
  {
    IncludeDisabledProviders: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
    ItemId: t.Optional(t.String({ format: 'uuid' })),
    SearchInfo: t.Optional(AlbumInfoSchema),
    SearchProviderName: t.Optional(
      t.Union([
        t.String({ description: 'Will only search within the given provider when set.' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const DayOfWeekSchema = t.UnionEnum(
  ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  { default: undefined },
)

export const NameGuidPairSchema = t.Object(
  {
    Id: t.Optional(t.String({ format: 'uuid' })),
    Name: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ProgramAudioSchema = t.UnionEnum(
  ['Mono', 'Stereo', 'Dolby', 'DolbyDigital', 'Thx', 'Atmos'],
  { default: undefined },
)

export const ChannelTypeSchema = t.UnionEnum(['TV', 'Radio'], {
  description: 'Enum ChannelType.',
  default: undefined,
})

export const ChapterInfoSchema = t.Object(
  {
    ImageDateModified: t.Optional(t.Date()),
    ImagePath: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the image path.' }), t.Null()]),
    ),
    ImageTag: t.Optional(t.Union([t.String(), t.Null()])),
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    StartPositionTicks: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Gets or sets the start position ticks.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Class ChapterInfo.' },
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

export const IsoTypeSchema = t.UnionEnum(['Dvd', 'BluRay'], {
  description: 'Enum IsoType.',
  default: undefined,
})

export const LocationTypeSchema = t.UnionEnum(['FileSystem', 'Remote', 'Virtual', 'Offline'], {
  description: 'Enum LocationType.',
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

export const MediaProtocolSchema = t.UnionEnum(
  ['File', 'Http', 'Rtmp', 'Rtsp', 'Udp', 'Rtp', 'Ftp'],
  { default: undefined },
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
    DeliveryUrl: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the delivery URL.' }), t.Null()]),
    ),
    FileName: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the filename.' }), t.Null()]),
    ),
    Index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the index.',
      }),
    ),
    MimeType: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the MIME type.' }), t.Null()]),
    ),
  },
  { additionalProperties: false, description: 'Class MediaAttachment.' },
)

export const SubtitleDeliveryMethodSchema = t.UnionEnum(['Encode', 'Embed', 'External', 'Hls'], {
  default: undefined,
})

export const MediaStreamTypeSchema = t.UnionEnum(['Audio', 'Video', 'Subtitle', 'EmbeddedImage'], {
  description: 'Enum MediaStreamType.',
  default: undefined,
})

export const MediaStreamSchema = t.Object(
  {
    AspectRatio: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the aspect ratio.' }), t.Null()]),
    ),
    AverageFrameRate: t.Optional(
      t.Union([
        t.Number({ format: 'float', description: 'Gets or sets the average frame rate.' }),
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
    ChannelLayout: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the channel layout.' }), t.Null()]),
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
    Codec: t.Optional(t.Union([t.String({ description: 'Gets or sets the codec.' }), t.Null()])),
    CodecTag: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the codec tag.' }), t.Null()]),
    ),
    CodecTimeBase: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the codec time base.' }), t.Null()]),
    ),
    ColorPrimaries: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the color primaries.' }), t.Null()]),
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
    Comment: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the comment.' }), t.Null()]),
    ),
    DeliveryMethod: t.Optional(SubtitleDeliveryMethodSchema),
    DeliveryUrl: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the delivery URL.' }), t.Null()]),
    ),
    DisplayTitle: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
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
    Index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the index.',
      }),
    ),
    IsAVC: t.Optional(t.Union([t.Boolean(), t.Null()])),
    IsAnamorphic: t.Optional(
      t.Union([
        t.Boolean({ description: 'Gets a value indicating whether this instance is anamorphic.' }),
        t.Null(),
      ]),
    ),
    IsDefault: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this instance is default.',
      }),
    ),
    IsExternal: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this instance is external.',
      }),
    ),
    IsExternalUrl: t.Optional(
      t.Union([
        t.Boolean({
          description: 'Gets or sets a value indicating whether this instance is external URL.',
        }),
        t.Null(),
      ]),
    ),
    IsForced: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this instance is forced.',
      }),
    ),
    IsInterlaced: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this instance is interlaced.',
      }),
    ),
    IsTextSubtitleStream: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    Language: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the language.' }), t.Null()]),
    ),
    Level: t.Optional(
      t.Union([t.Number({ format: 'double', description: 'Gets or sets the level.' }), t.Null()]),
    ),
    NalLengthSize: t.Optional(t.Union([t.String(), t.Null()])),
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
    Path: t.Optional(t.Union([t.String({ description: 'Gets or sets the filename.' }), t.Null()])),
    PixelFormat: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the pixel format.' }), t.Null()]),
    ),
    Profile: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the profile.' }), t.Null()]),
    ),
    RealFrameRate: t.Optional(
      t.Union([
        t.Number({ format: 'float', description: 'Gets or sets the real frame rate.' }),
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
    SupportsExternalStream: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether [supports external stream].',
      }),
    ),
    TimeBase: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the time base.' }), t.Null()]),
    ),
    Title: t.Optional(t.Union([t.String({ description: 'Gets or sets the title.' }), t.Null()])),
    Type: t.Optional(MediaStreamTypeSchema),
    VideoRange: t.ReadonlyOptional(
      t.Union([
        t.String({ description: 'Gets or sets the video range.', readOnly: true }),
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
    localizedDefault: t.Optional(t.Union([t.String(), t.Null()])),
    localizedForced: t.Optional(t.Union([t.String(), t.Null()])),
    localizedUndefined: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false, description: 'Class MediaStream.' },
)

export const TransportStreamTimestampSchema = t.UnionEnum(['None', 'Zero', 'Valid'], {
  default: undefined,
})

export const MediaSourceTypeSchema = t.UnionEnum(['Default', 'Grouping', 'Placeholder'], {
  default: undefined,
})

export const Video3DFormatSchema = t.UnionEnum(
  ['HalfSideBySide', 'FullSideBySide', 'FullTopAndBottom', 'HalfTopAndBottom', 'MVC'],
  { default: undefined },
)

export const VideoTypeSchema = t.UnionEnum(['VideoFile', 'Iso', 'Dvd', 'BluRay'], {
  description: 'Enum VideoType.',
  default: undefined,
})

export const MediaSourceInfoSchema = t.Object(
  {
    AnalyzeDurationMs: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    Bitrate: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    BufferMs: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    Container: t.Optional(t.Union([t.String(), t.Null()])),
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
    ETag: t.Optional(t.Union([t.String(), t.Null()])),
    EncoderPath: t.Optional(t.Union([t.String(), t.Null()])),
    EncoderProtocol: t.Optional(MediaProtocolSchema),
    Formats: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    GenPtsInput: t.Optional(t.Boolean()),
    Id: t.Optional(t.Union([t.String(), t.Null()])),
    IgnoreDts: t.Optional(t.Boolean()),
    IgnoreIndex: t.Optional(t.Boolean()),
    IsInfiniteStream: t.Optional(t.Boolean()),
    IsRemote: t.Optional(
      t.Boolean({ description: 'Differentiate internet url vs local network.' }),
    ),
    IsoType: t.Optional(IsoTypeSchema),
    LiveStreamId: t.Optional(t.Union([t.String(), t.Null()])),
    MediaAttachments: t.Optional(t.Union([t.Array(MediaAttachmentSchema), t.Null()])),
    MediaStreams: t.Optional(t.Union([t.Array(MediaStreamSchema), t.Null()])),
    Name: t.Optional(t.Union([t.String(), t.Null()])),
    OpenToken: t.Optional(t.Union([t.String(), t.Null()])),
    Path: t.Optional(t.Union([t.String(), t.Null()])),
    Protocol: t.Optional(MediaProtocolSchema),
    ReadAtNativeFramerate: t.Optional(t.Boolean()),
    RequiredHttpHeaders: t.Optional(t.Union([t.Record(t.String(), t.String()), t.Null()])),
    RequiresClosing: t.Optional(t.Boolean()),
    RequiresLooping: t.Optional(t.Boolean()),
    RequiresOpening: t.Optional(t.Boolean()),
    RunTimeTicks: t.Optional(
      t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
    ),
    Size: t.Optional(
      t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
    ),
    SupportsDirectPlay: t.Optional(t.Boolean()),
    SupportsDirectStream: t.Optional(t.Boolean()),
    SupportsProbing: t.Optional(t.Boolean()),
    SupportsTranscoding: t.Optional(t.Boolean()),
    Timestamp: t.Optional(TransportStreamTimestampSchema),
    TranscodingContainer: t.Optional(t.Union([t.String(), t.Null()])),
    TranscodingSubProtocol: t.Optional(t.Union([t.String(), t.Null()])),
    TranscodingUrl: t.Optional(t.Union([t.String(), t.Null()])),
    Type: t.Optional(MediaSourceTypeSchema),
    Video3DFormat: t.Optional(Video3DFormatSchema),
    VideoType: t.Optional(VideoTypeSchema),
  },
  { additionalProperties: false },
)

export const BaseItemPersonSchema = t.Object(
  {
    Id: t.Optional(t.Union([t.String({ description: 'Gets or sets the identifier.' }), t.Null()])),
    ImageBlurHashes: t.Optional(
      t.Union([
        t.Object(
          {
            Art: t.Optional(t.Record(t.String(), t.String())),
            Backdrop: t.Optional(t.Record(t.String(), t.String())),
            Banner: t.Optional(t.Record(t.String(), t.String())),
            Box: t.Optional(t.Record(t.String(), t.String())),
            BoxRear: t.Optional(t.Record(t.String(), t.String())),
            Chapter: t.Optional(t.Record(t.String(), t.String())),
            Disc: t.Optional(t.Record(t.String(), t.String())),
            Logo: t.Optional(t.Record(t.String(), t.String())),
            Menu: t.Optional(t.Record(t.String(), t.String())),
            Primary: t.Optional(t.Record(t.String(), t.String())),
            Profile: t.Optional(t.Record(t.String(), t.String())),
            Screenshot: t.Optional(t.Record(t.String(), t.String())),
            Thumb: t.Optional(t.Record(t.String(), t.String())),
          },
          { description: 'Gets or sets the primary image blurhash.' },
        ),
        t.Null(),
      ]),
    ),
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    PrimaryImageTag: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the primary image tag.' }), t.Null()]),
    ),
    Role: t.Optional(t.Union([t.String({ description: 'Gets or sets the role.' }), t.Null()])),
    Type: t.Optional(t.Union([t.String({ description: 'Gets or sets the type.' }), t.Null()])),
  },
  {
    additionalProperties: false,
    description: 'This is used by the api to get information about a Person within a BaseItem.',
  },
)

export const PlayAccessSchema = t.UnionEnum(['Full', 'None'], { default: undefined })

export const MediaUrlSchema = t.Object(
  {
    Name: t.Optional(t.Union([t.String(), t.Null()])),
    Url: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const UserItemDataDtoSchema = t.Object(
  {
    IsFavorite: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this instance is favorite.',
      }),
    ),
    ItemId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the item identifier.' }), t.Null()]),
    ),
    Key: t.Optional(t.Union([t.String({ description: 'Gets or sets the key.' }), t.Null()])),
    LastPlayedDate: t.Optional(
      t.Union([t.Date({ description: 'Gets or sets the last played date.' }), t.Null()]),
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
    PlayCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the play count.',
      }),
    ),
    PlaybackPositionTicks: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Gets or sets the playback position ticks.',
      }),
    ),
    Played: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether this MediaBrowser.Model.Dto.UserItemDataDto is played.',
      }),
    ),
    PlayedPercentage: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'Gets or sets the played percentage.' }),
        t.Null(),
      ]),
    ),
    Rating: t.Optional(
      t.Union([t.Number({ format: 'double', description: 'Gets or sets the rating.' }), t.Null()]),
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
  },
  { additionalProperties: false, description: 'Class UserItemDataDto.' },
)

export const BaseItemDtoSchema = t.Recursive((Self) =>
  t.Object(
    {
      AirDays: t.Optional(
        t.Union([
          t.Array(DayOfWeekSchema, { description: 'Gets or sets the air days.' }),
          t.Null(),
        ]),
      ),
      AirTime: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the air time.' }), t.Null()]),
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
      AirsBeforeSeasonNumber: t.Optional(
        t.Union([
          t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          t.Null(),
        ]),
      ),
      Album: t.Optional(t.Union([t.String({ description: 'Gets or sets the album.' }), t.Null()])),
      AlbumArtist: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the album artist.' }), t.Null()]),
      ),
      AlbumArtists: t.Optional(
        t.Union([
          t.Array(NameGuidPairSchema, { description: 'Gets or sets the album artists.' }),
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
      AlbumId: t.Optional(
        t.Union([
          t.String({ format: 'uuid', description: 'Gets or sets the album id.' }),
          t.Null(),
        ]),
      ),
      AlbumPrimaryImageTag: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the album image tag.' }), t.Null()]),
      ),
      Altitude: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
      Aperture: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
      ArtistCount: t.Optional(
        t.Union([
          t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          t.Null(),
        ]),
      ),
      ArtistItems: t.Optional(
        t.Union([
          t.Array(NameGuidPairSchema, { description: 'Gets or sets the artist items.' }),
          t.Null(),
        ]),
      ),
      Artists: t.Optional(
        t.Union([t.Array(t.String(), { description: 'Gets or sets the artists.' }), t.Null()]),
      ),
      AspectRatio: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the aspect ratio.' }), t.Null()]),
      ),
      Audio: t.Optional(ProgramAudioSchema),
      BackdropImageTags: t.Optional(
        t.Union([
          t.Array(t.String(), { description: 'Gets or sets the backdrop image tags.' }),
          t.Null(),
        ]),
      ),
      CameraMake: t.Optional(t.Union([t.String(), t.Null()])),
      CameraModel: t.Optional(t.Union([t.String(), t.Null()])),
      CanDelete: t.Optional(t.Union([t.Boolean(), t.Null()])),
      CanDownload: t.Optional(t.Union([t.Boolean(), t.Null()])),
      ChannelId: t.Optional(
        t.Union([
          t.String({ format: 'uuid', description: 'Gets or sets the channel identifier.' }),
          t.Null(),
        ]),
      ),
      ChannelName: t.Optional(t.Union([t.String(), t.Null()])),
      ChannelNumber: t.Optional(t.Union([t.String(), t.Null()])),
      ChannelPrimaryImageTag: t.Optional(
        t.Union([
          t.String({ description: 'Gets or sets the channel primary image tag.' }),
          t.Null(),
        ]),
      ),
      ChannelType: t.Optional(ChannelTypeSchema),
      Chapters: t.Optional(
        t.Union([
          t.Array(ChapterInfoSchema, { description: 'Gets or sets the chapters.' }),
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
      CollectionType: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the type of the collection.' }), t.Null()]),
      ),
      CommunityRating: t.Optional(
        t.Union([
          t.Number({ format: 'float', description: 'Gets or sets the community rating.' }),
          t.Null(),
        ]),
      ),
      CompletionPercentage: t.Optional(
        t.Union([
          t.Number({ format: 'double', description: 'Gets or sets the completion percentage.' }),
          t.Null(),
        ]),
      ),
      Container: t.Optional(t.Union([t.String(), t.Null()])),
      CriticRating: t.Optional(
        t.Union([
          t.Number({ format: 'float', description: 'Gets or sets the critic rating.' }),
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
      CurrentProgram: t.Optional(Self),
      CustomRating: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the custom rating.' }), t.Null()]),
      ),
      DateCreated: t.Optional(
        t.Union([t.Date({ description: 'Gets or sets the date created.' }), t.Null()]),
      ),
      DateLastMediaAdded: t.Optional(t.Union([t.Date(), t.Null()])),
      DisplayOrder: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the display order.' }), t.Null()]),
      ),
      DisplayPreferencesId: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the display preferences id.' }), t.Null()]),
      ),
      EnableMediaSourceDisplay: t.Optional(t.Union([t.Boolean(), t.Null()])),
      EndDate: t.Optional(
        t.Union([t.Date({ description: 'Gets or sets the end date.' }), t.Null()]),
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
      EpisodeTitle: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the episode title.' }), t.Null()]),
      ),
      Etag: t.Optional(t.Union([t.String({ description: 'Gets or sets the etag.' }), t.Null()])),
      ExposureTime: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
      ExternalUrls: t.Optional(
        t.Union([
          t.Array(ExternalUrlSchema, { description: 'Gets or sets the external urls.' }),
          t.Null(),
        ]),
      ),
      ExtraType: t.Optional(t.Union([t.String(), t.Null()])),
      FocalLength: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
      ForcedSortName: t.Optional(t.Union([t.String(), t.Null()])),
      GenreItems: t.Optional(t.Union([t.Array(NameGuidPairSchema), t.Null()])),
      Genres: t.Optional(
        t.Union([t.Array(t.String(), { description: 'Gets or sets the genres.' }), t.Null()]),
      ),
      HasSubtitles: t.Optional(t.Union([t.Boolean(), t.Null()])),
      Height: t.Optional(
        t.Union([
          t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          t.Null(),
        ]),
      ),
      Id: t.Optional(t.String({ format: 'uuid', description: 'Gets or sets the id.' })),
      ImageBlurHashes: t.Optional(
        t.Union([
          t.Object(
            {
              Art: t.Optional(t.Record(t.String(), t.String())),
              Backdrop: t.Optional(t.Record(t.String(), t.String())),
              Banner: t.Optional(t.Record(t.String(), t.String())),
              Box: t.Optional(t.Record(t.String(), t.String())),
              BoxRear: t.Optional(t.Record(t.String(), t.String())),
              Chapter: t.Optional(t.Record(t.String(), t.String())),
              Disc: t.Optional(t.Record(t.String(), t.String())),
              Logo: t.Optional(t.Record(t.String(), t.String())),
              Menu: t.Optional(t.Record(t.String(), t.String())),
              Primary: t.Optional(t.Record(t.String(), t.String())),
              Profile: t.Optional(t.Record(t.String(), t.String())),
              Screenshot: t.Optional(t.Record(t.String(), t.String())),
              Thumb: t.Optional(t.Record(t.String(), t.String())),
            },
            {
              description:
                'Gets or sets the blurhashes for the image tags.\r\nMaps image type to dictionary mapping image tag to blurhash value.',
            },
          ),
          t.Null(),
        ]),
      ),
      ImageOrientation: t.Optional(ImageOrientationSchema),
      ImageTags: t.Optional(
        t.Union([
          t.Record(t.String(), t.String(), { description: 'Gets or sets the image tags.' }),
          t.Null(),
        ]),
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
      IsFolder: t.Optional(
        t.Union([
          t.Boolean({
            description: 'Gets or sets a value indicating whether this instance is folder.',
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
      IsKids: t.Optional(
        t.Union([
          t.Boolean({
            description: 'Gets or sets a value indicating whether this instance is kids.',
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
      IsMovie: t.Optional(
        t.Union([
          t.Boolean({
            description: 'Gets or sets a value indicating whether this instance is movie.',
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
      IsPlaceHolder: t.Optional(
        t.Union([
          t.Boolean({
            description: 'Gets or sets a value indicating whether this instance is place holder.',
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
      IsRepeat: t.Optional(
        t.Union([
          t.Boolean({
            description: 'Gets or sets a value indicating whether this instance is repeat.',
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
      IsSports: t.Optional(
        t.Union([
          t.Boolean({
            description: 'Gets or sets a value indicating whether this instance is sports.',
          }),
          t.Null(),
        ]),
      ),
      IsoSpeedRating: t.Optional(
        t.Union([
          t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          t.Null(),
        ]),
      ),
      IsoType: t.Optional(IsoTypeSchema),
      Latitude: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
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
      LocationType: t.Optional(LocationTypeSchema),
      LockData: t.Optional(
        t.Union([
          t.Boolean({
            description: 'Gets or sets a value indicating whether [enable internet providers].',
          }),
          t.Null(),
        ]),
      ),
      LockedFields: t.Optional(
        t.Union([
          t.Array(MetadataFieldSchema, { description: 'Gets or sets the locked fields.' }),
          t.Null(),
        ]),
      ),
      Longitude: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
      MediaSourceCount: t.Optional(
        t.Union([
          t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          t.Null(),
        ]),
      ),
      MediaSources: t.Optional(
        t.Union([
          t.Array(MediaSourceInfoSchema, { description: 'Gets or sets the media versions.' }),
          t.Null(),
        ]),
      ),
      MediaStreams: t.Optional(
        t.Union([
          t.Array(MediaStreamSchema, { description: 'Gets or sets the media streams.' }),
          t.Null(),
        ]),
      ),
      MediaType: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the type of the media.' }), t.Null()]),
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
      Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
      Number: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the number.' }), t.Null()]),
      ),
      OfficialRating: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the official rating.' }), t.Null()]),
      ),
      OriginalTitle: t.Optional(t.Union([t.String(), t.Null()])),
      Overview: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the overview.' }), t.Null()]),
      ),
      ParentArtImageTag: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the parent art image tag.' }), t.Null()]),
      ),
      ParentArtItemId: t.Optional(
        t.Union([
          t.String({
            description:
              'If the item does not have a art, this will hold the Id of the Parent that has one.',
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
      ParentBackdropItemId: t.Optional(
        t.Union([
          t.String({
            description:
              'If the item does not have any backdrops, this will hold the Id of the Parent that has one.',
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
      ParentLogoImageTag: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the parent logo image tag.' }), t.Null()]),
      ),
      ParentLogoItemId: t.Optional(
        t.Union([
          t.String({
            description:
              'If the item does not have a logo, this will hold the Id of the Parent that has one.',
          }),
          t.Null(),
        ]),
      ),
      ParentPrimaryImageItemId: t.Optional(
        t.Union([
          t.String({ description: 'Gets or sets the parent primary image item identifier.' }),
          t.Null(),
        ]),
      ),
      ParentPrimaryImageTag: t.Optional(
        t.Union([
          t.String({ description: 'Gets or sets the parent primary image tag.' }),
          t.Null(),
        ]),
      ),
      ParentThumbImageTag: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the parent thumb image tag.' }), t.Null()]),
      ),
      ParentThumbItemId: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the parent thumb item id.' }), t.Null()]),
      ),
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
      Path: t.Optional(t.Union([t.String({ description: 'Gets or sets the path.' }), t.Null()])),
      People: t.Optional(
        t.Union([
          t.Array(BaseItemPersonSchema, { description: 'Gets or sets the people.' }),
          t.Null(),
        ]),
      ),
      PlayAccess: t.Optional(PlayAccessSchema),
      PlaylistItemId: t.Optional(
        t.Union([
          t.String({ description: 'Gets or sets the playlist item identifier.' }),
          t.Null(),
        ]),
      ),
      PreferredMetadataCountryCode: t.Optional(t.Union([t.String(), t.Null()])),
      PreferredMetadataLanguage: t.Optional(t.Union([t.String(), t.Null()])),
      PremiereDate: t.Optional(
        t.Union([t.Date({ description: 'Gets or sets the premiere date.' }), t.Null()]),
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
      ProductionLocations: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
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
      ProgramCount: t.Optional(
        t.Union([
          t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          t.Null(),
        ]),
      ),
      ProgramId: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the program identifier.' }), t.Null()]),
      ),
      ProviderIds: t.Optional(
        t.Union([
          t.Record(t.String(), t.String(), { description: 'Gets or sets the provider ids.' }),
          t.Null(),
        ]),
      ),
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
      RemoteTrailers: t.Optional(
        t.Union([
          t.Array(MediaUrlSchema, { description: 'Gets or sets the trailer urls.' }),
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
      ScreenshotImageTags: t.Optional(
        t.Union([
          t.Array(t.String(), { description: 'Gets or sets the screenshot image tags.' }),
          t.Null(),
        ]),
      ),
      SeasonId: t.Optional(
        t.Union([
          t.String({ format: 'uuid', description: 'Gets or sets the season identifier.' }),
          t.Null(),
        ]),
      ),
      SeasonName: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the name of the season.' }), t.Null()]),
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
      SeriesId: t.Optional(
        t.Union([
          t.String({ format: 'uuid', description: 'Gets or sets the series id.' }),
          t.Null(),
        ]),
      ),
      SeriesName: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the name of the series.' }), t.Null()]),
      ),
      SeriesPrimaryImageTag: t.Optional(
        t.Union([
          t.String({ description: 'Gets or sets the series primary image tag.' }),
          t.Null(),
        ]),
      ),
      SeriesStudio: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the series studio.' }), t.Null()]),
      ),
      SeriesThumbImageTag: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the series thumb image tag.' }), t.Null()]),
      ),
      SeriesTimerId: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the series timer identifier.' }), t.Null()]),
      ),
      ServerId: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the server identifier.' }), t.Null()]),
      ),
      ShutterSpeed: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
      Software: t.Optional(t.Union([t.String(), t.Null()])),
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
      SortName: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the name of the sort.' }), t.Null()]),
      ),
      SourceType: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the type of the source.' }), t.Null()]),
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
      StartDate: t.Optional(
        t.Union([t.Date({ description: 'The start date of the recording, in UTC.' }), t.Null()]),
      ),
      Status: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the status.' }), t.Null()]),
      ),
      Studios: t.Optional(
        t.Union([
          t.Array(NameGuidPairSchema, { description: 'Gets or sets the studios.' }),
          t.Null(),
        ]),
      ),
      SupportsSync: t.Optional(
        t.Union([
          t.Boolean({
            description: 'Gets or sets a value indicating whether [supports synchronize].',
          }),
          t.Null(),
        ]),
      ),
      Taglines: t.Optional(
        t.Union([t.Array(t.String(), { description: 'Gets or sets the taglines.' }), t.Null()]),
      ),
      Tags: t.Optional(
        t.Union([t.Array(t.String(), { description: 'Gets or sets the tags.' }), t.Null()]),
      ),
      TimerId: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the timer identifier.' }), t.Null()]),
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
      Type: t.Optional(t.Union([t.String({ description: 'Gets or sets the type.' }), t.Null()])),
      UserData: t.Optional(UserItemDataDtoSchema),
      Video3DFormat: t.Optional(Video3DFormatSchema),
      VideoType: t.Optional(VideoTypeSchema),
      Width: t.Optional(
        t.Union([
          t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          t.Null(),
        ]),
      ),
    },
    {
      additionalProperties: false,
      description:
        'This is strictly used as a data transfer object from the api layer.\r\nThis holds information about a BaseItem in a format that is convenient for the client.',
    },
  ),
)

export const ThemeMediaResultSchema = t.Object(
  {
    Items: t.Optional(
      t.Union([t.Array(BaseItemDtoSchema, { description: 'Gets or sets the items.' }), t.Null()]),
    ),
    OwnerId: t.Optional(t.String({ format: 'uuid', description: 'Gets or sets the owner id.' })),
    StartIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the first record in Items.',
      }),
    ),
    TotalRecordCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of records available.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Class ThemeMediaResult.' },
)

export const AllThemeMediaResultSchema = t.Object(
  {
    SoundtrackSongsResult: t.Optional(ThemeMediaResultSchema),
    ThemeSongsResult: t.Optional(ThemeMediaResultSchema),
    ThemeVideosResult: t.Optional(ThemeMediaResultSchema),
  },
  { additionalProperties: false },
)

export const ArchitectureSchema = t.UnionEnum(['X86', 'X64', 'Arm', 'Arm64', 'Wasm'], {
  default: undefined,
})

export const ArtistInfoSchema = t.Object(
  {
    IndexNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    IsAutomated: t.Optional(t.Boolean()),
    MetadataCountryCode: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the metadata country code.' }), t.Null()]),
    ),
    MetadataLanguage: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the metadata language.' }), t.Null()]),
    ),
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    ParentIndexNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    Path: t.Optional(t.Union([t.String({ description: 'Gets or sets the path.' }), t.Null()])),
    PremiereDate: t.Optional(t.Union([t.Date(), t.Null()])),
    ProviderIds: t.Optional(
      t.Union([
        t.Record(t.String(), t.String(), { description: 'Gets or sets the provider ids.' }),
        t.Null(),
      ]),
    ),
    SongInfos: t.Optional(t.Union([t.Array(SongInfoSchema), t.Null()])),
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
  },
  { additionalProperties: false },
)

export const ArtistInfoRemoteSearchQuerySchema = t.Object(
  {
    IncludeDisabledProviders: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
    ItemId: t.Optional(t.String({ format: 'uuid' })),
    SearchInfo: t.Optional(ArtistInfoSchema),
    SearchProviderName: t.Optional(
      t.Union([
        t.String({ description: 'Will only search within the given provider when set.' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const AuthenticateUserByNameSchema = t.Object(
  {
    Password: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the sha1-hashed password.' }), t.Null()]),
    ),
    Pw: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the plain text password.' }), t.Null()]),
    ),
    Username: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the username.' }), t.Null()]),
    ),
  },
  { additionalProperties: false, description: 'The authenticate user by name request body.' },
)

export const AuthenticationInfoSchema = t.Object(
  {
    AccessToken: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the access token.' }), t.Null()]),
    ),
    AppName: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the name of the application.' }), t.Null()]),
    ),
    AppVersion: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the application version.' }), t.Null()]),
    ),
    DateCreated: t.Optional(t.Date({ description: 'Gets or sets the date created.' })),
    DateLastActivity: t.Optional(t.Date()),
    DateRevoked: t.Optional(
      t.Union([t.Date({ description: 'Gets or sets the date revoked.' }), t.Null()]),
    ),
    DeviceId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the device identifier.' }), t.Null()]),
    ),
    DeviceName: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the name of the device.' }), t.Null()]),
    ),
    Id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Gets or sets the identifier.',
      }),
    ),
    IsActive: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this instance is active.',
      }),
    ),
    UserId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets the user identifier.' }),
    ),
    UserName: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const AuthenticationInfoQueryResultSchema = t.Object(
  {
    Items: t.Optional(
      t.Union([
        t.Array(AuthenticationInfoSchema, { description: 'Gets or sets the items.' }),
        t.Null(),
      ]),
    ),
    StartIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the first record in Items.',
      }),
    ),
    TotalRecordCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of records available.',
      }),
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
  ],
  { default: undefined },
)

export const ProfileConditionSchema = t.Object(
  {
    Condition: t.Optional(ProfileConditionTypeSchema),
    IsRequired: t.Optional(t.Boolean()),
    Property: t.Optional(ProfileConditionValueSchema),
    Value: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const CodecTypeSchema = t.UnionEnum(['Video', 'VideoAudio', 'Audio'], { default: undefined })

export const CodecProfileSchema = t.Object(
  {
    ApplyConditions: t.Optional(t.Union([t.Array(ProfileConditionSchema), t.Null()])),
    Codec: t.Optional(t.Union([t.String(), t.Null()])),
    Conditions: t.Optional(t.Union([t.Array(ProfileConditionSchema), t.Null()])),
    Container: t.Optional(t.Union([t.String(), t.Null()])),
    Type: t.Optional(CodecTypeSchema),
  },
  { additionalProperties: false },
)

export const DlnaProfileTypeSchema = t.UnionEnum(['Audio', 'Video', 'Photo'], {
  default: undefined,
})

export const ContainerProfileSchema = t.Object(
  {
    Conditions: t.Optional(t.Union([t.Array(ProfileConditionSchema), t.Null()])),
    Container: t.Optional(t.Union([t.String(), t.Null()])),
    Type: t.Optional(DlnaProfileTypeSchema),
  },
  { additionalProperties: false },
)

export const DirectPlayProfileSchema = t.Object(
  {
    AudioCodec: t.Optional(t.Union([t.String(), t.Null()])),
    Container: t.Optional(t.Union([t.String(), t.Null()])),
    Type: t.Optional(DlnaProfileTypeSchema),
    VideoCodec: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const HeaderMatchTypeSchema = t.UnionEnum(['Equals', 'Regex', 'Substring'], {
  default: undefined,
})

export const HttpHeaderInfoSchema = t.Object(
  {
    Match: t.Optional(HeaderMatchTypeSchema),
    Name: t.Optional(t.Union([t.String(), t.Null()])),
    Value: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const DeviceIdentificationSchema = t.Object(
  {
    FriendlyName: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the name of the friendly.' }), t.Null()]),
    ),
    Headers: t.Optional(
      t.Union([
        t.Array(HttpHeaderInfoSchema, { description: 'Gets or sets the headers.' }),
        t.Null(),
      ]),
    ),
    Manufacturer: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the manufacturer.' }), t.Null()]),
    ),
    ManufacturerUrl: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the manufacturer URL.' }), t.Null()]),
    ),
    ModelDescription: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the model description.' }), t.Null()]),
    ),
    ModelName: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the name of the model.' }), t.Null()]),
    ),
    ModelNumber: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the model number.' }), t.Null()]),
    ),
    ModelUrl: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the model URL.' }), t.Null()]),
    ),
    SerialNumber: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the serial number.' }), t.Null()]),
    ),
  },
  { additionalProperties: false },
)

export const ResponseProfileSchema = t.Object(
  {
    AudioCodec: t.Optional(t.Union([t.String(), t.Null()])),
    Conditions: t.Optional(t.Union([t.Array(ProfileConditionSchema), t.Null()])),
    Container: t.Optional(t.Union([t.String(), t.Null()])),
    MimeType: t.Optional(t.Union([t.String(), t.Null()])),
    OrgPn: t.Optional(t.Union([t.String(), t.Null()])),
    Type: t.Optional(DlnaProfileTypeSchema),
    VideoCodec: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const SubtitleProfileSchema = t.Object(
  {
    Container: t.Optional(t.Union([t.String(), t.Null()])),
    DidlMode: t.Optional(t.Union([t.String(), t.Null()])),
    Format: t.Optional(t.Union([t.String(), t.Null()])),
    Language: t.Optional(t.Union([t.String(), t.Null()])),
    Method: t.Optional(SubtitleDeliveryMethodSchema),
  },
  { additionalProperties: false },
)

export const EncodingContextSchema = t.UnionEnum(['Streaming', 'Static'], { default: undefined })

export const TranscodeSeekInfoSchema = t.UnionEnum(['Auto', 'Bytes'], { default: undefined })

export const TranscodingProfileSchema = t.Object(
  {
    AudioCodec: t.Optional(t.Union([t.String(), t.Null()])),
    BreakOnNonKeyFrames: t.Optional(t.Boolean()),
    Container: t.Optional(t.Union([t.String(), t.Null()])),
    Context: t.Optional(EncodingContextSchema),
    CopyTimestamps: t.Optional(t.Boolean()),
    EnableMpegtsM2TsMode: t.Optional(t.Boolean()),
    EnableSubtitlesInManifest: t.Optional(t.Boolean()),
    EstimateContentLength: t.Optional(t.Boolean()),
    MaxAudioChannels: t.Optional(t.Union([t.String(), t.Null()])),
    MinSegments: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    Protocol: t.Optional(t.Union([t.String(), t.Null()])),
    SegmentLength: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    TranscodeSeekInfo: t.Optional(TranscodeSeekInfoSchema),
    Type: t.Optional(DlnaProfileTypeSchema),
    VideoCodec: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const XmlAttributeSchema = t.Object(
  {
    Name: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the name of the attribute.' }), t.Null()]),
    ),
    Value: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the value of the attribute.' }), t.Null()]),
    ),
  },
  { additionalProperties: false, description: 'Defines the MediaBrowser.Model.Dlna.XmlAttribute.' },
)

export const DeviceProfileSchema = t.Object(
  {
    AlbumArtPn: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the AlbumArtPn.' }), t.Null()]),
    ),
    CodecProfiles: t.Optional(
      t.Union([
        t.Array(CodecProfileSchema, { description: 'Gets or sets the CodecProfiles.' }),
        t.Null(),
      ]),
    ),
    ContainerProfiles: t.Optional(
      t.Union([
        t.Array(ContainerProfileSchema, { description: 'Gets or sets the ContainerProfiles.' }),
        t.Null(),
      ]),
    ),
    DirectPlayProfiles: t.Optional(
      t.Union([
        t.Array(DirectPlayProfileSchema, { description: 'Gets or sets the direct play profiles.' }),
        t.Null(),
      ]),
    ),
    EnableAlbumArtInDidl: t.Optional(
      t.Boolean({ description: 'Gets or sets a value indicating whether EnableAlbumArtInDidl.' }),
    ),
    EnableMSMediaReceiverRegistrar: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether EnableMSMediaReceiverRegistrar.',
      }),
    ),
    EnableSingleAlbumArtLimit: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether EnableSingleAlbumArtLimit.',
      }),
    ),
    EnableSingleSubtitleLimit: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether EnableSingleSubtitleLimit.',
      }),
    ),
    FriendlyName: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the FriendlyName.' }), t.Null()]),
    ),
    Id: t.Optional(t.Union([t.String({ description: 'Gets or sets the Id.' }), t.Null()])),
    Identification: t.Optional(DeviceIdentificationSchema),
    IgnoreTranscodeByteRangeRequests: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether IgnoreTranscodeByteRangeRequests.',
      }),
    ),
    Manufacturer: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the Manufacturer.' }), t.Null()]),
    ),
    ManufacturerUrl: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the ManufacturerUrl.' }), t.Null()]),
    ),
    MaxAlbumArtHeight: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the MaxAlbumArtHeight.',
      }),
    ),
    MaxAlbumArtWidth: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the MaxAlbumArtWidth.',
      }),
    ),
    MaxIconHeight: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the MaxIconHeight.',
        }),
        t.Null(),
      ]),
    ),
    MaxIconWidth: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the MaxIconWidth.',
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
          description: 'Gets or sets the MaxStaticBitrate.',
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
          description: 'Gets or sets the MaxStaticMusicBitrate.',
        }),
        t.Null(),
      ]),
    ),
    MaxStreamingBitrate: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the MaxStreamingBitrate.',
        }),
        t.Null(),
      ]),
    ),
    ModelDescription: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the ModelDescription.' }), t.Null()]),
    ),
    ModelName: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the ModelName.' }), t.Null()]),
    ),
    ModelNumber: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the ModelNumber.' }), t.Null()]),
    ),
    ModelUrl: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the ModelUrl.' }), t.Null()]),
    ),
    MusicStreamingTranscodingBitrate: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the MusicStreamingTranscodingBitrate.',
        }),
        t.Null(),
      ]),
    ),
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the Name.' }), t.Null()])),
    ProtocolInfo: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the ProtocolInfo.' }), t.Null()]),
    ),
    RequiresPlainFolders: t.Optional(
      t.Boolean({ description: 'Gets or sets a value indicating whether RequiresPlainFolders.' }),
    ),
    RequiresPlainVideoItems: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether RequiresPlainVideoItems.',
      }),
    ),
    ResponseProfiles: t.Optional(
      t.Union([
        t.Array(ResponseProfileSchema, { description: 'Gets or sets the ResponseProfiles.' }),
        t.Null(),
      ]),
    ),
    SerialNumber: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the SerialNumber.' }), t.Null()]),
    ),
    SonyAggregationFlags: t.Optional(
      t.Union([
        t.String({
          description:
            'Gets or sets the content of the aggregationFlags element in the urn:schemas-sonycom:av namespace.',
        }),
        t.Null(),
      ]),
    ),
    SubtitleProfiles: t.Optional(
      t.Union([
        t.Array(SubtitleProfileSchema, { description: 'Gets or sets the SubtitleProfiles.' }),
        t.Null(),
      ]),
    ),
    SupportedMediaTypes: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the SupportedMediaTypes.' }), t.Null()]),
    ),
    TimelineOffsetSeconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the TimelineOffsetSeconds.',
      }),
    ),
    TranscodingProfiles: t.Optional(
      t.Union([
        t.Array(TranscodingProfileSchema, {
          description: 'Gets or sets the transcoding profiles.',
        }),
        t.Null(),
      ]),
    ),
    UserId: t.Optional(t.Union([t.String({ description: 'Gets or sets the UserId.' }), t.Null()])),
    XmlRootAttributes: t.Optional(
      t.Union([
        t.Array(XmlAttributeSchema, { description: 'Gets or sets the XmlRootAttributes.' }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    description: 'Defines the MediaBrowser.Model.Dlna.DeviceProfile.',
  },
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
  ],
  { description: 'This exists simply to identify a set of known commands.', default: undefined },
)

export const ClientCapabilitiesSchema = t.Object(
  {
    AppStoreUrl: t.Optional(t.Union([t.String(), t.Null()])),
    DeviceProfile: t.Optional(DeviceProfileSchema),
    IconUrl: t.Optional(t.Union([t.String(), t.Null()])),
    MessageCallbackUrl: t.Optional(t.Union([t.String(), t.Null()])),
    PlayableMediaTypes: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    SupportedCommands: t.Optional(t.Union([t.Array(GeneralCommandTypeSchema), t.Null()])),
    SupportsContentUploading: t.Optional(t.Boolean()),
    SupportsMediaControl: t.Optional(t.Boolean()),
    SupportsPersistentIdentifier: t.Optional(t.Boolean()),
    SupportsSync: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const BaseItemSchema = t.Object(
  {
    Container: t.Optional(t.Union([t.String(), t.Null()])),
    DateLastSaved: t.Optional(t.Date()),
    ExtraIds: t.Optional(t.Union([t.Array(t.String({ format: 'uuid' })), t.Null()])),
    Height: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    IsHD: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    IsShortcut: t.Optional(t.Boolean()),
    RemoteTrailers: t.Optional(
      t.Union([
        t.Array(MediaUrlSchema, { description: 'Gets or sets the remote trailers.' }),
        t.Null(),
      ]),
    ),
    ShortcutPath: t.Optional(t.Union([t.String(), t.Null()])),
    Size: t.Optional(
      t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
    ),
    SupportsExternalTransfer: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    Width: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false, description: 'Class BaseItem.' },
)

export const QueueItemSchema = t.Object(
  {
    Id: t.Optional(t.String({ format: 'uuid' })),
    PlaylistItemId: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const PlayMethodSchema = t.UnionEnum(['Transcode', 'DirectStream', 'DirectPlay'], {
  default: undefined,
})

export const RepeatModeSchema = t.UnionEnum(['RepeatNone', 'RepeatAll', 'RepeatOne'], {
  default: undefined,
})

export const PlayerStateInfoSchema = t.Object(
  {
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
    CanSeek: t.Optional(
      t.Boolean({ description: 'Gets or sets a value indicating whether this instance can seek.' }),
    ),
    IsMuted: t.Optional(
      t.Boolean({ description: 'Gets or sets a value indicating whether this instance is muted.' }),
    ),
    IsPaused: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this instance is paused.',
      }),
    ),
    MediaSourceId: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the now playing media version identifier.' }),
        t.Null(),
      ]),
    ),
    PlayMethod: t.Optional(PlayMethodSchema),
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
    RepeatMode: t.Optional(RepeatModeSchema),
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
  },
  { additionalProperties: false },
)

export const TranscodeReasonSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const TranscodingInfoSchema = t.Object(
  {
    AudioChannels: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    AudioCodec: t.Optional(t.Union([t.String(), t.Null()])),
    Bitrate: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    CompletionPercentage: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
    Container: t.Optional(t.Union([t.String(), t.Null()])),
    Framerate: t.Optional(t.Union([t.Number({ format: 'float' }), t.Null()])),
    Height: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    IsAudioDirect: t.Optional(t.Boolean()),
    IsVideoDirect: t.Optional(t.Boolean()),
    TranscodeReasons: t.Optional(t.Union([t.Array(TranscodeReasonSchema), t.Null()])),
    VideoCodec: t.Optional(t.Union([t.String(), t.Null()])),
    Width: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const SessionInfoSchema = t.Object(
  {
    AdditionalUsers: t.Optional(t.Union([t.Array(SessionUserInfoSchema), t.Null()])),
    ApplicationVersion: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the application version.' }), t.Null()]),
    ),
    Capabilities: t.Optional(ClientCapabilitiesSchema),
    Client: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the type of the client.' }), t.Null()]),
    ),
    DeviceId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the device id.' }), t.Null()]),
    ),
    DeviceName: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the name of the device.' }), t.Null()]),
    ),
    DeviceType: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the type of the device.' }), t.Null()]),
    ),
    FullNowPlayingItem: t.Optional(BaseItemSchema),
    HasCustomDeviceName: t.Optional(t.Boolean()),
    Id: t.Optional(t.Union([t.String({ description: 'Gets or sets the id.' }), t.Null()])),
    IsActive: t.ReadonlyOptional(
      t.Boolean({
        description: 'Gets a value indicating whether this instance is active.',
        readOnly: true,
      }),
    ),
    LastActivityDate: t.Optional(t.Date({ description: 'Gets or sets the last activity date.' })),
    LastPlaybackCheckIn: t.Optional(
      t.Date({ description: 'Gets or sets the last playback check in.' }),
    ),
    NowPlayingItem: t.Optional(BaseItemDtoSchema),
    NowPlayingQueue: t.Optional(t.Union([t.Array(QueueItemSchema), t.Null()])),
    NowViewingItem: t.Optional(BaseItemDtoSchema),
    PlayState: t.Optional(PlayerStateInfoSchema),
    PlayableMediaTypes: t.ReadonlyOptional(
      t.Union([
        t.Array(t.String(), {
          description: 'Gets or sets the playable media types.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    PlaylistItemId: t.Optional(t.Union([t.String(), t.Null()])),
    RemoteEndPoint: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the remote end point.' }), t.Null()]),
    ),
    ServerId: t.Optional(t.Union([t.String(), t.Null()])),
    SupportedCommands: t.ReadonlyOptional(
      t.Union([
        t.Array(GeneralCommandTypeSchema, {
          description: 'Gets or sets the supported commands.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    SupportsMediaControl: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    SupportsRemoteControl: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    TranscodingInfo: t.Optional(TranscodingInfoSchema),
    UserId: t.Optional(t.String({ format: 'uuid', description: 'Gets or sets the user id.' })),
    UserName: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the username.' }), t.Null()]),
    ),
    UserPrimaryImageTag: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false, description: 'Class SessionInfo.' },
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
    DisplayCollectionsView: t.Optional(t.Boolean()),
    DisplayMissingEpisodes: t.Optional(t.Boolean()),
    EnableLocalPassword: t.Optional(t.Boolean()),
    EnableNextEpisodeAutoPlay: t.Optional(t.Boolean()),
    GroupedFolders: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    HidePlayedInLatest: t.Optional(t.Boolean()),
    LatestItemsExcludes: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    MyMediaExcludes: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    OrderedViews: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    PlayDefaultAudioTrack: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether [play default audio track].',
      }),
    ),
    RememberAudioSelections: t.Optional(t.Boolean()),
    RememberSubtitleSelections: t.Optional(t.Boolean()),
    SubtitleLanguagePreference: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the subtitle language preference.' }),
        t.Null(),
      ]),
    ),
    SubtitleMode: t.Optional(SubtitlePlaybackModeSchema),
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
    AccessSchedules: t.Optional(t.Union([t.Array(AccessScheduleSchema), t.Null()])),
    AuthenticationProviderId: t.Optional(t.Union([t.String(), t.Null()])),
    BlockUnratedItems: t.Optional(t.Union([t.Array(UnratedItemSchema), t.Null()])),
    BlockedChannels: t.Optional(t.Union([t.Array(t.String({ format: 'uuid' })), t.Null()])),
    BlockedMediaFolders: t.Optional(t.Union([t.Array(t.String({ format: 'uuid' })), t.Null()])),
    BlockedTags: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    EnableAllChannels: t.Optional(t.Boolean()),
    EnableAllDevices: t.Optional(t.Boolean()),
    EnableAllFolders: t.Optional(t.Boolean()),
    EnableAudioPlaybackTranscoding: t.Optional(t.Boolean()),
    EnableContentDeletion: t.Optional(t.Boolean()),
    EnableContentDeletionFromFolders: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    EnableContentDownloading: t.Optional(t.Boolean()),
    EnableLiveTvAccess: t.Optional(t.Boolean()),
    EnableLiveTvManagement: t.Optional(t.Boolean()),
    EnableMediaConversion: t.Optional(t.Boolean()),
    EnableMediaPlayback: t.Optional(t.Boolean()),
    EnablePlaybackRemuxing: t.Optional(t.Boolean()),
    EnablePublicSharing: t.Optional(t.Boolean()),
    EnableRemoteAccess: t.Optional(t.Boolean()),
    EnableRemoteControlOfOtherUsers: t.Optional(t.Boolean()),
    EnableSharedDeviceControl: t.Optional(t.Boolean()),
    EnableSyncTranscoding: t.Optional(
      t.Boolean({ description: 'Gets or sets a value indicating whether [enable synchronize].' }),
    ),
    EnableUserPreferenceAccess: t.Optional(t.Boolean()),
    EnableVideoPlaybackTranscoding: t.Optional(t.Boolean()),
    EnabledChannels: t.Optional(t.Union([t.Array(t.String({ format: 'uuid' })), t.Null()])),
    EnabledDevices: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    EnabledFolders: t.Optional(t.Union([t.Array(t.String({ format: 'uuid' })), t.Null()])),
    ForceRemoteSourceTranscoding: t.Optional(t.Boolean()),
    InvalidLoginAttemptCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    IsAdministrator: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this instance is administrator.',
      }),
    ),
    IsDisabled: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this instance is disabled.',
      }),
    ),
    IsHidden: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this instance is hidden.',
      }),
    ),
    LoginAttemptsBeforeLockout: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    MaxActiveSessions: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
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
    PasswordResetProviderId: t.Optional(t.Union([t.String(), t.Null()])),
    RemoteClientBitrateLimit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    SyncPlayAccess: t.Optional(SyncPlayUserAccessTypeSchema),
  },
  { additionalProperties: false },
)

export const UserDtoSchema = t.Object(
  {
    Configuration: t.Optional(UserConfigurationSchema),
    EnableAutoLogin: t.Optional(
      t.Union([
        t.Boolean({ description: 'Gets or sets whether async login is enabled or not.' }),
        t.Null(),
      ]),
    ),
    HasConfiguredEasyPassword: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether this instance has configured easy password.',
      }),
    ),
    HasConfiguredPassword: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether this instance has configured password.',
      }),
    ),
    HasPassword: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this instance has password.',
      }),
    ),
    Id: t.Optional(t.String({ format: 'uuid', description: 'Gets or sets the id.' })),
    LastActivityDate: t.Optional(
      t.Union([t.Date({ description: 'Gets or sets the last activity date.' }), t.Null()]),
    ),
    LastLoginDate: t.Optional(
      t.Union([t.Date({ description: 'Gets or sets the last login date.' }), t.Null()]),
    ),
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    Policy: t.Optional(UserPolicySchema),
    PrimaryImageAspectRatio: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'Gets or sets the primary image aspect ratio.' }),
        t.Null(),
      ]),
    ),
    PrimaryImageTag: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the primary image tag.' }), t.Null()]),
    ),
    ServerId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the server identifier.' }), t.Null()]),
    ),
    ServerName: t.Optional(
      t.Union([
        t.String({
          description:
            'Gets or sets the name of the server.\r\nThis is not used by the server and is for client-side usage only.',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'Class UserDto.' },
)

export const AuthenticationResultSchema = t.Object(
  {
    AccessToken: t.Optional(t.Union([t.String(), t.Null()])),
    ServerId: t.Optional(t.Union([t.String(), t.Null()])),
    SessionInfo: t.Optional(SessionInfoSchema),
    User: t.Optional(UserDtoSchema),
  },
  { additionalProperties: false },
)

export const BaseItemDtoQueryResultSchema = t.Object(
  {
    Items: t.Optional(
      t.Union([t.Array(BaseItemDtoSchema, { description: 'Gets or sets the items.' }), t.Null()]),
    ),
    StartIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the first record in Items.',
      }),
    ),
    TotalRecordCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of records available.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const BasePluginConfigurationSchema = t.Object(
  {},
  { additionalProperties: false, description: 'Class BasePluginConfiguration.' },
)

export const BookInfoSchema = t.Object(
  {
    IndexNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    IsAutomated: t.Optional(t.Boolean()),
    MetadataCountryCode: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the metadata country code.' }), t.Null()]),
    ),
    MetadataLanguage: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the metadata language.' }), t.Null()]),
    ),
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    ParentIndexNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    Path: t.Optional(t.Union([t.String({ description: 'Gets or sets the path.' }), t.Null()])),
    PremiereDate: t.Optional(t.Union([t.Date(), t.Null()])),
    ProviderIds: t.Optional(
      t.Union([
        t.Record(t.String(), t.String(), { description: 'Gets or sets the provider ids.' }),
        t.Null(),
      ]),
    ),
    SeriesName: t.Optional(t.Union([t.String(), t.Null()])),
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
  },
  { additionalProperties: false },
)

export const BookInfoRemoteSearchQuerySchema = t.Object(
  {
    IncludeDisabledProviders: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
    ItemId: t.Optional(t.String({ format: 'uuid' })),
    SearchInfo: t.Optional(BookInfoSchema),
    SearchProviderName: t.Optional(
      t.Union([
        t.String({ description: 'Will only search within the given provider when set.' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const BoxSetInfoSchema = t.Object(
  {
    IndexNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    IsAutomated: t.Optional(t.Boolean()),
    MetadataCountryCode: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the metadata country code.' }), t.Null()]),
    ),
    MetadataLanguage: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the metadata language.' }), t.Null()]),
    ),
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    ParentIndexNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    Path: t.Optional(t.Union([t.String({ description: 'Gets or sets the path.' }), t.Null()])),
    PremiereDate: t.Optional(t.Union([t.Date(), t.Null()])),
    ProviderIds: t.Optional(
      t.Union([
        t.Record(t.String(), t.String(), { description: 'Gets or sets the provider ids.' }),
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
  },
  { additionalProperties: false },
)

export const BoxSetInfoRemoteSearchQuerySchema = t.Object(
  {
    IncludeDisabledProviders: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
    ItemId: t.Optional(t.String({ format: 'uuid' })),
    SearchInfo: t.Optional(BoxSetInfoSchema),
    SearchProviderName: t.Optional(
      t.Union([
        t.String({ description: 'Will only search within the given provider when set.' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const BrandingOptionsSchema = t.Object(
  {
    CustomCss: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the custom CSS.' }), t.Null()]),
    ),
    LoginDisclaimer: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the login disclaimer.' }), t.Null()]),
    ),
  },
  { additionalProperties: false },
)

export const BufferRequestDtoSchema = t.Object(
  {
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
    PositionTicks: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Gets or sets the position ticks.',
      }),
    ),
    When: t.Optional(
      t.Date({ description: 'Gets or sets when the request has been made by the client.' }),
    ),
  },
  { additionalProperties: false, description: 'Class BufferRequestDto.' },
)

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

export const ChannelMediaTypeSchema = t.UnionEnum(['Audio', 'Video', 'Photo'], {
  default: undefined,
})

export const ChannelFeaturesSchema = t.Object(
  {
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
    CanFilter: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this instance can filter.',
      }),
    ),
    CanSearch: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this instance can search.',
      }),
    ),
    ContentTypes: t.Optional(
      t.Union([
        t.Array(ChannelMediaContentTypeSchema, { description: 'Gets or sets the content types.' }),
        t.Null(),
      ]),
    ),
    DefaultSortFields: t.Optional(
      t.Union([
        t.Array(ChannelItemSortFieldSchema, {
          description: 'Gets or sets the default sort orders.',
        }),
        t.Null(),
      ]),
    ),
    Id: t.Optional(t.Union([t.String({ description: 'Gets or sets the identifier.' }), t.Null()])),
    MaxPageSize: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'Represents the maximum number of records the channel allows retrieving at a time.',
        }),
        t.Null(),
      ]),
    ),
    MediaTypes: t.Optional(
      t.Union([
        t.Array(ChannelMediaTypeSchema, { description: 'Gets or sets the media types.' }),
        t.Null(),
      ]),
    ),
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    SupportsContentDownloading: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether [supports content downloading].',
      }),
    ),
    SupportsLatestMedia: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether [supports latest media].',
      }),
    ),
    SupportsSortOrderToggle: t.Optional(
      t.Boolean({
        description: 'Indicates if a sort ascending/descending toggle is supported or not.',
      }),
    ),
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

export const NameIdPairSchema = t.Object(
  {
    Id: t.Optional(t.Union([t.String({ description: 'Gets or sets the identifier.' }), t.Null()])),
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
  },
  { additionalProperties: false },
)

export const TunerChannelMappingSchema = t.Object(
  {
    Id: t.Optional(t.Union([t.String(), t.Null()])),
    Name: t.Optional(t.Union([t.String(), t.Null()])),
    ProviderChannelId: t.Optional(t.Union([t.String(), t.Null()])),
    ProviderChannelName: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ChannelMappingOptionsDtoSchema = t.Object(
  {
    Mappings: t.Optional(
      t.Union([
        t.Array(NameValuePairSchema, { description: 'Gets or sets list of mappings.' }),
        t.Null(),
      ]),
    ),
    ProviderChannels: t.Optional(
      t.Union([
        t.Array(NameIdPairSchema, { description: 'Gets or sets list of provider channels.' }),
        t.Null(),
      ]),
    ),
    ProviderName: t.Optional(
      t.Union([t.String({ description: 'Gets or sets provider name.' }), t.Null()]),
    ),
    TunerChannels: t.Optional(
      t.Union([
        t.Array(TunerChannelMappingSchema, { description: 'Gets or sets list of tuner channels.' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'Channel mapping options dto.' },
)

export const ClientCapabilitiesDtoSchema = t.Object(
  {
    AppStoreUrl: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the app store url.' }), t.Null()]),
    ),
    DeviceProfile: t.Optional(DeviceProfileSchema),
    IconUrl: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the icon url.' }), t.Null()]),
    ),
    MessageCallbackUrl: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the message callback url.' }), t.Null()]),
    ),
    PlayableMediaTypes: t.Optional(
      t.Union([
        t.Array(t.String(), { description: 'Gets or sets the list of playable media types.' }),
        t.Null(),
      ]),
    ),
    SupportedCommands: t.Optional(
      t.Union([
        t.Array(GeneralCommandTypeSchema, {
          description: 'Gets or sets the list of supported commands.',
        }),
        t.Null(),
      ]),
    ),
    SupportsContentUploading: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether session supports content uploading.',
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
    SupportsSync: t.Optional(
      t.Boolean({ description: 'Gets or sets a value indicating whether session supports sync.' }),
    ),
  },
  { additionalProperties: false, description: 'Client capabilities dto.' },
)

export const CollectionCreationResultSchema = t.Object(
  { Id: t.Optional(t.String({ format: 'uuid' })) },
  { additionalProperties: false },
)

export const ConfigurationPageTypeSchema = t.UnionEnum(['PluginConfiguration', 'None'], {
  description: 'Enum ConfigurationPageType.',
  default: undefined,
})

export const ConfigurationPageInfoSchema = t.Object(
  {
    ConfigurationPageType: t.Optional(ConfigurationPageTypeSchema),
    DisplayName: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the display name.' }), t.Null()]),
    ),
    EnableInMainMenu: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether the configurations page is enabled in the main menu.',
      }),
    ),
    MenuIcon: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the menu icon.' }), t.Null()]),
    ),
    MenuSection: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the menu section.' }), t.Null()]),
    ),
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    PluginId: t.Optional(
      t.Union([t.String({ format: 'uuid', description: 'Gets or sets the plugin id.' }), t.Null()]),
    ),
  },
  { additionalProperties: false, description: 'The configuration page info.' },
)

export const ControlResponseSchema = t.Object(
  {
    Headers: t.ReadonlyOptional(
      t.Union([t.Record(t.String(), t.String(), { readOnly: true }), t.Null()]),
    ),
    IsSuccessful: t.Optional(t.Boolean()),
    Xml: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const CountryInfoSchema = t.Object(
  {
    DisplayName: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the display name.' }), t.Null()]),
    ),
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    ThreeLetterISORegionName: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the name of the three letter ISO region.' }),
        t.Null(),
      ]),
    ),
    TwoLetterISORegionName: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the name of the two letter ISO region.' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'Class CountryInfo.' },
)

export const CreatePlaylistDtoSchema = t.Object(
  {
    Ids: t.Optional(
      t.Union([
        t.Array(t.String({ format: 'uuid' }), {
          description: 'Gets or sets item ids to add to the playlist.',
        }),
        t.Null(),
      ]),
    ),
    MediaType: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the media type.' }), t.Null()]),
    ),
    Name: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the name of the new playlist.' }), t.Null()]),
    ),
    UserId: t.Optional(
      t.Union([t.String({ format: 'uuid', description: 'Gets or sets the user id.' }), t.Null()]),
    ),
  },
  { additionalProperties: false, description: 'Create new playlist dto.' },
)

export const CreateUserByNameSchema = t.Object(
  {
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the username.' }), t.Null()])),
    Password: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the password.' }), t.Null()]),
    ),
  },
  { additionalProperties: false, description: 'The create user by name request body.' },
)

export const CultureDtoSchema = t.Object(
  {
    DisplayName: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the display name.' }), t.Null()]),
    ),
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    ThreeLetterISOLanguageName: t.ReadonlyOptional(
      t.Union([
        t.String({
          description: 'Gets or sets the name of the three letter ISO language.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    ThreeLetterISOLanguageNames: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    TwoLetterISOLanguageName: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the name of the two letter ISO language.' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'Class CultureDto.' },
)

export const DayPatternSchema = t.UnionEnum(['Daily', 'Weekdays', 'Weekends'], {
  default: undefined,
})

export const DefaultDirectoryBrowserInfoDtoSchema = t.Object(
  { Path: t.Optional(t.Union([t.String({ description: 'Gets or sets the path.' }), t.Null()])) },
  { additionalProperties: false, description: 'Default directory browser info.' },
)

export const DeviceInfoSchema = t.Object(
  {
    AppName: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the name of the application.' }), t.Null()]),
    ),
    AppVersion: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the application version.' }), t.Null()]),
    ),
    Capabilities: t.Optional(ClientCapabilitiesSchema),
    DateLastActivity: t.Optional(t.Date({ description: 'Gets or sets the date last modified.' })),
    IconUrl: t.Optional(t.Union([t.String(), t.Null()])),
    Id: t.Optional(t.Union([t.String({ description: 'Gets or sets the identifier.' }), t.Null()])),
    LastUserId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets the last user identifier.' }),
    ),
    LastUserName: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the last name of the user.' }), t.Null()]),
    ),
    Name: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const DeviceInfoQueryResultSchema = t.Object(
  {
    Items: t.Optional(
      t.Union([t.Array(DeviceInfoSchema, { description: 'Gets or sets the items.' }), t.Null()]),
    ),
    StartIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the first record in Items.',
      }),
    ),
    TotalRecordCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of records available.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const DeviceOptionsSchema = t.Object(
  { CustomName: t.Optional(t.Union([t.String(), t.Null()])) },
  { additionalProperties: false },
)

export const DeviceProfileTypeSchema = t.UnionEnum(['System', 'User'], { default: undefined })

export const DeviceProfileInfoSchema = t.Object(
  {
    Id: t.Optional(t.Union([t.String({ description: 'Gets or sets the identifier.' }), t.Null()])),
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    Type: t.Optional(DeviceProfileTypeSchema),
  },
  { additionalProperties: false },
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
    Client: t.Optional(t.Union([t.String({ description: 'Gets or sets the client.' }), t.Null()])),
    CustomPrefs: t.Optional(
      t.Union([
        t.Record(t.String(), t.String(), { description: 'Gets or sets the custom prefs.' }),
        t.Null(),
      ]),
    ),
    Id: t.Optional(t.Union([t.String({ description: 'Gets or sets the user id.' }), t.Null()])),
    IndexBy: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the index by.' }), t.Null()]),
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
    RememberIndexing: t.Optional(
      t.Boolean({ description: 'Gets or sets a value indicating whether [remember indexing].' }),
    ),
    RememberSorting: t.Optional(
      t.Boolean({ description: 'Gets or sets a value indicating whether [remember sorting].' }),
    ),
    ScrollDirection: t.Optional(ScrollDirectionSchema),
    ShowBackdrop: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether to show backdrops on this item.',
      }),
    ),
    ShowSidebar: t.Optional(
      t.Boolean({ description: 'Gets or sets a value indicating whether [show sidebar].' }),
    ),
    SortBy: t.Optional(t.Union([t.String({ description: 'Gets or sets the sort by.' }), t.Null()])),
    SortOrder: t.Optional(SortOrderSchema),
    ViewType: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the type of the view.' }), t.Null()]),
    ),
  },
  {
    additionalProperties: false,
    description:
      'Defines the display preferences for any item that supports them (usually Folders).',
  },
)

export const EndPointInfoSchema = t.Object(
  { IsInNetwork: t.Optional(t.Boolean()), IsLocal: t.Optional(t.Boolean()) },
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
  ],
  {
    description: 'The specific media type of an MediaBrowser.Model.Providers.ExternalIdInfo.',
    default: undefined,
  },
)

export const ExternalIdInfoSchema = t.Object(
  {
    Key: t.Optional(
      t.Union([
        t.String({
          description:
            'Gets or sets the unique key for this id. This key should be unique across all providers.',
        }),
        t.Null(),
      ]),
    ),
    Name: t.Optional(
      t.Union([
        t.String({
          description:
            'Gets or sets the display name of the external id provider (IE: IMDB, MusicBrainz, etc).',
        }),
        t.Null(),
      ]),
    ),
    Type: t.Optional(ExternalIdMediaTypeSchema),
    UrlFormatString: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the URL format string.' }), t.Null()]),
    ),
  },
  {
    additionalProperties: false,
    description: 'Represents the external id information for serialization to the client.',
  },
)

export const FFmpegLocationSchema = t.UnionEnum(['NotFound', 'SetByArgument', 'Custom', 'System'], {
  description: 'Enum describing the location of the FFmpeg tool.',
  default: undefined,
})

export const FileSystemEntryTypeSchema = t.UnionEnum(
  ['File', 'Directory', 'NetworkComputer', 'NetworkShare'],
  { description: 'Enum FileSystemEntryType.', default: undefined },
)

export const FileSystemEntryInfoSchema = t.Object(
  {
    Name: t.ReadonlyOptional(
      t.Union([t.String({ description: 'Gets the name.', readOnly: true }), t.Null()]),
    ),
    Path: t.ReadonlyOptional(
      t.Union([t.String({ description: 'Gets the path.', readOnly: true }), t.Null()]),
    ),
    Type: t.Optional(FileSystemEntryTypeSchema),
  },
  { additionalProperties: false, description: 'Class FileSystemEntryInfo.' },
)

export const FontFileSchema = t.Object(
  {
    DateCreated: t.Optional(t.Date({ description: 'Gets or sets the date created.' })),
    DateModified: t.Optional(t.Date({ description: 'Gets or sets the date modified.' })),
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    Size: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Gets or sets the size.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Class FontFile.' },
)

export const ForgotPasswordActionSchema = t.UnionEnum(
  ['ContactAdmin', 'PinCode', 'InNetworkRequired'],
  { default: undefined },
)

export const ForgotPasswordDtoSchema = t.Object(
  {
    EnteredUsername: t.String({
      description: 'Gets or sets the entered username to have its password reset.',
    }),
  },
  { additionalProperties: false, description: 'Forgot Password request body DTO.' },
)

export const ForgotPasswordResultSchema = t.Object(
  {
    Action: t.Optional(ForgotPasswordActionSchema),
    PinExpirationDate: t.Optional(
      t.Union([t.Date({ description: 'Gets or sets the pin expiration date.' }), t.Null()]),
    ),
    PinFile: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the pin file.' }), t.Null()]),
    ),
  },
  { additionalProperties: false },
)

export const GeneralCommandSchema = t.Object(
  {
    Arguments: t.Optional(t.Union([t.Record(t.String(), t.String()), t.Null()])),
    ControllingUserId: t.Optional(t.String({ format: 'uuid' })),
    Name: t.Optional(GeneralCommandTypeSchema),
  },
  { additionalProperties: false },
)

export const ItemFieldsSchema = t.UnionEnum(
  [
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
    EnableImageTypes: t.Optional(
      t.Union([
        t.Array(ImageTypeSchema, {
          description: 'Gets or sets the image types to include in the output.\r\nOptional.',
        }),
        t.Null(),
      ]),
    ),
    EnableImages: t.Optional(
      t.Union([
        t.Boolean({
          description: 'Gets or sets include image information in output.\r\nOptional.',
        }),
        t.Null(),
      ]),
    ),
    EnableTotalRecordCount: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether retrieve total record count.',
      }),
    ),
    EnableUserData: t.Optional(
      t.Union([
        t.Boolean({ description: 'Gets or sets include user data.\r\nOptional.' }),
        t.Null(),
      ]),
    ),
    Fields: t.Optional(
      t.Union([
        t.Array(ItemFieldsSchema, {
          description:
            'Gets or sets specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines.\r\nOptional.',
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
    Genres: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description: 'Gets or sets the genres to return guide information for.',
        }),
        t.Null(),
      ]),
    ),
    HasAired: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Gets or sets filter by programs that have completed airing, or not.\r\nOptional.',
        }),
        t.Null(),
      ]),
    ),
    ImageTypeLimit: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'Gets or sets the max number of images to return, per image type.\r\nOptional.',
        }),
        t.Null(),
      ]),
    ),
    IsAiring: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Gets or sets filter by programs that are currently airing, or not.\r\nOptional.',
        }),
        t.Null(),
      ]),
    ),
    IsKids: t.Optional(
      t.Union([t.Boolean({ description: 'Gets or sets filter for kids.\r\nOptional.' }), t.Null()]),
    ),
    IsMovie: t.Optional(
      t.Union([
        t.Boolean({ description: 'Gets or sets filter for movies.\r\nOptional.' }),
        t.Null(),
      ]),
    ),
    IsNews: t.Optional(
      t.Union([t.Boolean({ description: 'Gets or sets filter for news.\r\nOptional.' }), t.Null()]),
    ),
    IsSeries: t.Optional(
      t.Union([
        t.Boolean({ description: 'Gets or sets filter for series.\r\nOptional.' }),
        t.Null(),
      ]),
    ),
    IsSports: t.Optional(
      t.Union([
        t.Boolean({ description: 'Gets or sets filter for sports.\r\nOptional.' }),
        t.Null(),
      ]),
    ),
    LibrarySeriesId: t.Optional(
      t.String({
        format: 'uuid',
        description: 'Gets or sets filter by library series id.\r\nOptional.',
      }),
    ),
    Limit: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the maximum number of records to return.\r\nOptional.',
        }),
        t.Null(),
      ]),
    ),
    MaxEndDate: t.Optional(
      t.Union([
        t.Date({ description: 'Gets or sets the maximum premiere end date.\r\nOptional.' }),
        t.Null(),
      ]),
    ),
    MaxStartDate: t.Optional(
      t.Union([
        t.Date({ description: 'Gets or sets the maximum premiere start date.\r\nOptional.' }),
        t.Null(),
      ]),
    ),
    MinEndDate: t.Optional(
      t.Union([
        t.Date({ description: 'Gets or sets the minimum premiere end date.\r\nOptional.' }),
        t.Null(),
      ]),
    ),
    MinStartDate: t.Optional(
      t.Union([
        t.Date({ description: 'Gets or sets the minimum premiere start date.\r\nOptional.' }),
        t.Null(),
      ]),
    ),
    SeriesTimerId: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets filter by series timer id.\r\nOptional.' }),
        t.Null(),
      ]),
    ),
    SortBy: t.Optional(
      t.Union([
        t.String({
          description:
            'Gets or sets specify one or more sort orders, comma delimited. Options: Name, StartDate.\r\nOptional.',
        }),
        t.Null(),
      ]),
    ),
    SortOrder: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets sort Order - Ascending,Descending.' }),
        t.Null(),
      ]),
    ),
    StartIndex: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'Gets or sets the record index to start at. All items with a lower index will be dropped from the results.\r\nOptional.',
        }),
        t.Null(),
      ]),
    ),
    UserId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets optional. Filter by user id.' }),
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
    GroupId: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Gets the group identifier.', readOnly: true }),
    ),
    GroupName: t.ReadonlyOptional(
      t.Union([t.String({ description: 'Gets the group name.', readOnly: true }), t.Null()]),
    ),
    LastUpdatedAt: t.ReadonlyOptional(
      t.Date({ description: 'Gets the date when this DTO has been created.', readOnly: true }),
    ),
    Participants: t.ReadonlyOptional(
      t.Union([
        t.Array(t.String(), { description: 'Gets the participants.', readOnly: true }),
        t.Null(),
      ]),
    ),
    State: t.Optional(GroupStateTypeSchema),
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
    'CreateGroupDenied',
    'JoinGroupDenied',
    'LibraryAccessDenied',
  ],
  { description: 'Enum GroupUpdateType.', default: undefined },
)

export const GuideInfoSchema = t.Object(
  {
    EndDate: t.Optional(t.Date({ description: 'Gets or sets the end date.' })),
    StartDate: t.Optional(t.Date({ description: 'Gets or sets the start date.' })),
  },
  { additionalProperties: false },
)

export const VersionSchema = t.Object(
  {
    Build: t.ReadonlyOptional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, readOnly: true }),
    ),
    Major: t.ReadonlyOptional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, readOnly: true }),
    ),
    MajorRevision: t.ReadonlyOptional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, readOnly: true }),
    ),
    Minor: t.ReadonlyOptional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, readOnly: true }),
    ),
    MinorRevision: t.ReadonlyOptional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, readOnly: true }),
    ),
    Revision: t.ReadonlyOptional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, readOnly: true }),
    ),
  },
  { additionalProperties: false },
)

export const IPluginSchema = t.Object(
  {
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
    Description: t.ReadonlyOptional(
      t.Union([t.String({ description: 'Gets the Description.', readOnly: true }), t.Null()]),
    ),
    Id: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Gets the unique id.', readOnly: true }),
    ),
    Name: t.ReadonlyOptional(
      t.Union([
        t.String({ description: 'Gets the name of the plugin.', readOnly: true }),
        t.Null(),
      ]),
    ),
    Version: t.Optional(VersionSchema),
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

export const ImageByNameInfoSchema = t.Object(
  {
    Context: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the context.' }), t.Null()]),
    ),
    FileLength: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Gets or sets the length of the file.',
      }),
    ),
    Format: t.Optional(t.Union([t.String({ description: 'Gets or sets the format.' }), t.Null()])),
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    Theme: t.Optional(t.Union([t.String({ description: 'Gets or sets the theme.' }), t.Null()])),
  },
  { additionalProperties: false },
)

export const ImageFormatSchema = t.UnionEnum(['Bmp', 'Gif', 'Jpg', 'Png', 'Webp'], {
  description: 'Enum ImageOutputFormat.',
  default: undefined,
})

export const ImageInfoSchema = t.Object(
  {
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
    ImageType: t.Optional(ImageTypeSchema),
    Path: t.Optional(t.Union([t.String({ description: 'Gets or sets the path.' }), t.Null()])),
    Size: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Gets or sets the size.',
      }),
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
  },
  { additionalProperties: false, description: 'Class ImageInfo.' },
)

export const ImageProviderInfoSchema = t.Object(
  {
    Name: t.ReadonlyOptional(
      t.Union([t.String({ description: 'Gets the name.', readOnly: true }), t.Null()]),
    ),
    SupportedImages: t.ReadonlyOptional(
      t.Union([
        t.Array(ImageTypeSchema, {
          description: 'Gets the supported image types.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'Class ImageProviderInfo.' },
)

export const ImageSavingConventionSchema = t.UnionEnum(['Legacy', 'Compatible'], {
  default: undefined,
})

export const InstallationInfoSchema = t.Object(
  {
    Changelog: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the changelog for this version.' }),
        t.Null(),
      ]),
    ),
    Checksum: t.Optional(
      t.Union([t.String({ description: 'Gets or sets a checksum for the binary.' }), t.Null()]),
    ),
    Guid: t.Optional(t.String({ format: 'uuid', description: 'Gets or sets the Id.' })),
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    SourceUrl: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the source URL.' }), t.Null()]),
    ),
    Version: t.Optional(VersionSchema),
  },
  { additionalProperties: false, description: 'Class InstallationInfo.' },
)

export const ItemCountsSchema = t.Object(
  {
    AlbumCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the album count.',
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
    BookCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the book count.',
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
    EpisodeCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the episode count.',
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
    MovieCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the movie count.',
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
    ProgramCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the program count.',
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
    SongCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the song count.',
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

export const LibraryOptionInfoDtoSchema = t.Object(
  {
    DefaultEnabled: t.Optional(
      t.Boolean({ description: 'Gets or sets a value indicating whether default enabled.' }),
    ),
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets name.' }), t.Null()])),
  },
  { additionalProperties: false, description: 'Library option info dto.' },
)

export const LibraryTypeOptionsDtoSchema = t.Object(
  {
    DefaultImageOptions: t.Optional(
      t.Union([
        t.Array(ImageOptionSchema, { description: 'Gets or sets the default image options.' }),
        t.Null(),
      ]),
    ),
    ImageFetchers: t.Optional(
      t.Union([
        t.Array(LibraryOptionInfoDtoSchema, { description: 'Gets or sets the image fetchers.' }),
        t.Null(),
      ]),
    ),
    MetadataFetchers: t.Optional(
      t.Union([
        t.Array(LibraryOptionInfoDtoSchema, { description: 'Gets or sets the metadata fetchers.' }),
        t.Null(),
      ]),
    ),
    SupportedImageTypes: t.Optional(
      t.Union([
        t.Array(ImageTypeSchema, { description: 'Gets or sets the supported image types.' }),
        t.Null(),
      ]),
    ),
    Type: t.Optional(t.Union([t.String({ description: 'Gets or sets the type.' }), t.Null()])),
  },
  { additionalProperties: false, description: 'Library type options dto.' },
)

export const LibraryOptionsResultDtoSchema = t.Object(
  {
    MetadataReaders: t.Optional(
      t.Union([
        t.Array(LibraryOptionInfoDtoSchema, { description: 'Gets or sets the metadata readers.' }),
        t.Null(),
      ]),
    ),
    MetadataSavers: t.Optional(
      t.Union([
        t.Array(LibraryOptionInfoDtoSchema, { description: 'Gets or sets the metadata savers.' }),
        t.Null(),
      ]),
    ),
    SubtitleFetchers: t.Optional(
      t.Union([
        t.Array(LibraryOptionInfoDtoSchema, { description: 'Gets or sets the subtitle fetchers.' }),
        t.Null(),
      ]),
    ),
    TypeOptions: t.Optional(
      t.Union([
        t.Array(LibraryTypeOptionsDtoSchema, { description: 'Gets or sets the type options.' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'Library options result dto.' },
)

export const LibraryUpdateInfoSchema = t.Object(
  {
    CollectionFolders: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    FoldersAddedTo: t.Optional(
      t.Union([
        t.Array(t.String(), { description: 'Gets or sets the folders added to.' }),
        t.Null(),
      ]),
    ),
    FoldersRemovedFrom: t.Optional(
      t.Union([
        t.Array(t.String(), { description: 'Gets or sets the folders removed from.' }),
        t.Null(),
      ]),
    ),
    IsEmpty: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    ItemsAdded: t.Optional(
      t.Union([t.Array(t.String(), { description: 'Gets or sets the items added.' }), t.Null()]),
    ),
    ItemsRemoved: t.Optional(
      t.Union([t.Array(t.String(), { description: 'Gets or sets the items removed.' }), t.Null()]),
    ),
    ItemsUpdated: t.Optional(
      t.Union([t.Array(t.String(), { description: 'Gets or sets the items updated.' }), t.Null()]),
    ),
  },
  { additionalProperties: false, description: 'Class LibraryUpdateInfo.' },
)

export const ListingsProviderInfoSchema = t.Object(
  {
    ChannelMappings: t.Optional(t.Union([t.Array(NameValuePairSchema), t.Null()])),
    Country: t.Optional(t.Union([t.String(), t.Null()])),
    EnableAllTuners: t.Optional(t.Boolean()),
    EnabledTuners: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    Id: t.Optional(t.Union([t.String(), t.Null()])),
    KidsCategories: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    ListingsId: t.Optional(t.Union([t.String(), t.Null()])),
    MovieCategories: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    MoviePrefix: t.Optional(t.Union([t.String(), t.Null()])),
    NewsCategories: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    Password: t.Optional(t.Union([t.String(), t.Null()])),
    Path: t.Optional(t.Union([t.String(), t.Null()])),
    PreferredLanguage: t.Optional(t.Union([t.String(), t.Null()])),
    SportsCategories: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    Type: t.Optional(t.Union([t.String(), t.Null()])),
    UserAgent: t.Optional(t.Union([t.String(), t.Null()])),
    Username: t.Optional(t.Union([t.String(), t.Null()])),
    ZipCode: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const LiveStreamResponseSchema = t.Object(
  { MediaSource: t.Optional(MediaSourceInfoSchema) },
  { additionalProperties: false },
)

export const LiveTvServiceStatusSchema = t.UnionEnum(['Ok', 'Unavailable'], { default: undefined })

export const LiveTvServiceInfoSchema = t.Object(
  {
    HasUpdateAvailable: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this instance has update available.',
      }),
    ),
    HomePageUrl: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the home page URL.' }), t.Null()]),
    ),
    IsVisible: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this instance is visible.',
      }),
    ),
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    Status: t.Optional(LiveTvServiceStatusSchema),
    StatusMessage: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the status message.' }), t.Null()]),
    ),
    Tuners: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    Version: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the version.' }), t.Null()]),
    ),
  },
  { additionalProperties: false, description: 'Class ServiceInfo.' },
)

export const LiveTvInfoSchema = t.Object(
  {
    EnabledUsers: t.Optional(
      t.Union([t.Array(t.String(), { description: 'Gets or sets the enabled users.' }), t.Null()]),
    ),
    IsEnabled: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this instance is enabled.',
      }),
    ),
    Services: t.Optional(
      t.Union([
        t.Array(LiveTvServiceInfoSchema, { description: 'Gets or sets the services.' }),
        t.Null(),
      ]),
    ),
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
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    Size: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Gets or sets the size.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const MediaEncoderPathDtoSchema = t.Object(
  {
    Path: t.Optional(
      t.Union([t.String({ description: 'Gets or sets media encoder path.' }), t.Null()]),
    ),
    PathType: t.Optional(
      t.Union([t.String({ description: 'Gets or sets media encoder path type.' }), t.Null()]),
    ),
  },
  { additionalProperties: false, description: 'Media Encoder Path Dto.' },
)

export const MediaPathDtoSchema = t.Object(
  {
    Name: t.String({ description: 'Gets or sets the name of the library.' }),
    Path: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the path to add.' }), t.Null()]),
    ),
    PathInfo: t.Optional(MediaPathInfoSchema),
  },
  { additionalProperties: false, description: 'Media Path dto.' },
)

export const MediaUpdateInfoDtoSchema = t.Object(
  {
    Path: t.Optional(t.Union([t.String({ description: 'Gets or sets media path.' }), t.Null()])),
    UpdateType: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets media update type.\r\nCreated, Modified, Deleted.' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'Media Update Info Dto.' },
)

export const ParentalRatingSchema = t.Object(
  {
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    Value: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the value.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Class ParentalRating.' },
)

export const MetadataEditorInfoSchema = t.Object(
  {
    ContentType: t.Optional(t.Union([t.String(), t.Null()])),
    ContentTypeOptions: t.Optional(t.Union([t.Array(NameValuePairSchema), t.Null()])),
    Countries: t.Optional(t.Union([t.Array(CountryInfoSchema), t.Null()])),
    Cultures: t.Optional(t.Union([t.Array(CultureDtoSchema), t.Null()])),
    ExternalIdInfos: t.Optional(t.Union([t.Array(ExternalIdInfoSchema), t.Null()])),
    ParentalRatingOptions: t.Optional(t.Union([t.Array(ParentalRatingSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const MetadataOptionsSchema = t.Object(
  {
    DisabledImageFetchers: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    DisabledMetadataFetchers: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    DisabledMetadataSavers: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    ImageFetcherOrder: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    ItemType: t.Optional(t.Union([t.String(), t.Null()])),
    LocalMetadataReaderOrder: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    MetadataFetcherOrder: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  },
  { additionalProperties: false, description: 'Class MetadataOptions.' },
)

export const MetadataRefreshModeSchema = t.UnionEnum(
  ['None', 'ValidationOnly', 'Default', 'FullRefresh'],
  { default: undefined },
)

export const MovePlaylistItemRequestDtoSchema = t.Object(
  {
    NewIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the new position.',
      }),
    ),
    PlaylistItemId: t.Optional(
      t.String({
        format: 'uuid',
        description: 'Gets or sets the playlist identifier of the item.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Class MovePlaylistItemRequestDto.' },
)

export const MovieInfoSchema = t.Object(
  {
    IndexNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    IsAutomated: t.Optional(t.Boolean()),
    MetadataCountryCode: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the metadata country code.' }), t.Null()]),
    ),
    MetadataLanguage: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the metadata language.' }), t.Null()]),
    ),
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    ParentIndexNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    Path: t.Optional(t.Union([t.String({ description: 'Gets or sets the path.' }), t.Null()])),
    PremiereDate: t.Optional(t.Union([t.Date(), t.Null()])),
    ProviderIds: t.Optional(
      t.Union([
        t.Record(t.String(), t.String(), { description: 'Gets or sets the provider ids.' }),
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
  },
  { additionalProperties: false },
)

export const MovieInfoRemoteSearchQuerySchema = t.Object(
  {
    IncludeDisabledProviders: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
    ItemId: t.Optional(t.String({ format: 'uuid' })),
    SearchInfo: t.Optional(MovieInfoSchema),
    SearchProviderName: t.Optional(
      t.Union([
        t.String({ description: 'Will only search within the given provider when set.' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const MusicVideoInfoSchema = t.Object(
  {
    Artists: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    IndexNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    IsAutomated: t.Optional(t.Boolean()),
    MetadataCountryCode: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the metadata country code.' }), t.Null()]),
    ),
    MetadataLanguage: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the metadata language.' }), t.Null()]),
    ),
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    ParentIndexNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    Path: t.Optional(t.Union([t.String({ description: 'Gets or sets the path.' }), t.Null()])),
    PremiereDate: t.Optional(t.Union([t.Date(), t.Null()])),
    ProviderIds: t.Optional(
      t.Union([
        t.Record(t.String(), t.String(), { description: 'Gets or sets the provider ids.' }),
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
  },
  { additionalProperties: false },
)

export const MusicVideoInfoRemoteSearchQuerySchema = t.Object(
  {
    IncludeDisabledProviders: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
    ItemId: t.Optional(t.String({ format: 'uuid' })),
    SearchInfo: t.Optional(MusicVideoInfoSchema),
    SearchProviderName: t.Optional(
      t.Union([
        t.String({ description: 'Will only search within the given provider when set.' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const NewGroupRequestDtoSchema = t.Object(
  {
    GroupName: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the group name.' }), t.Null()]),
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

export const NotificationLevelSchema = t.UnionEnum(['Normal', 'Warning', 'Error'], {
  default: undefined,
})

export const NotificationDtoSchema = t.Object(
  {
    Date: t.Optional(t.Date({ description: 'Gets or sets the notification date.' })),
    Description: t.Optional(
      t.Union([
        t.String({
          description: "Gets or sets the notification's description. Defaults to an empty string.",
        }),
        t.Null(),
      ]),
    ),
    Id: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the notification ID. Defaults to an empty string.' }),
        t.Null(),
      ]),
    ),
    IsRead: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether the notification has been read. Defaults to false.',
      }),
    ),
    Level: t.Optional(NotificationLevelSchema),
    Name: t.Optional(
      t.Union([
        t.String({
          description: "Gets or sets the notification's name. Defaults to an empty string.",
        }),
        t.Null(),
      ]),
    ),
    Url: t.Optional(
      t.Union([
        t.String({
          description: "Gets or sets the notification's URL. Defaults to an empty string.",
        }),
        t.Null(),
      ]),
    ),
    UserId: t.Optional(
      t.Union([
        t.String({
          description: "Gets or sets the notification's user ID. Defaults to an empty string.",
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'The notification DTO.' },
)

export const NotificationResultDtoSchema = t.Object(
  {
    Notifications: t.Optional(
      t.Union([
        t.Array(NotificationDtoSchema, {
          description: 'Gets or sets the current page of notifications.',
        }),
        t.Null(),
      ]),
    ),
    TotalRecordCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the total number of notifications.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'A list of notifications with the total record count for pagination.',
  },
)

export const NotificationTypeInfoSchema = t.Object(
  {
    Category: t.Optional(t.Union([t.String(), t.Null()])),
    Enabled: t.Optional(t.Boolean()),
    IsBasedOnUserEvent: t.Optional(t.Boolean()),
    Name: t.Optional(t.Union([t.String(), t.Null()])),
    Type: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const NotificationsSummaryDtoSchema = t.Object(
  {
    MaxUnreadNotificationLevel: t.Optional(NotificationLevelSchema),
    UnreadCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the number of unread notifications.',
      }),
    ),
  },
  { additionalProperties: false, description: 'The notification summary DTO.' },
)

export const ObjectGroupUpdateSchema = t.Object(
  {
    Data: t.ReadonlyOptional(t.Unknown()),
    GroupId: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Gets the group identifier.', readOnly: true }),
    ),
    Type: t.Optional(GroupUpdateTypeSchema),
  },
  { additionalProperties: false, description: 'Class GroupUpdate.' },
)

export const OpenLiveStreamDtoSchema = t.Object(
  {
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
    DeviceProfile: t.Optional(DeviceProfileSchema),
    DirectPlayProtocols: t.Optional(
      t.Union([
        t.Array(MediaProtocolSchema, { description: 'Gets or sets the device play protocols.' }),
        t.Null(),
      ]),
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
          description: 'Gets or sets a value indicating whether to enale direct stream.',
        }),
        t.Null(),
      ]),
    ),
    ItemId: t.Optional(
      t.Union([t.String({ format: 'uuid', description: 'Gets or sets the item id.' }), t.Null()]),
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
    OpenToken: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the open token.' }), t.Null()]),
    ),
    PlaySessionId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the play session id.' }), t.Null()]),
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
    UserId: t.Optional(
      t.Union([t.String({ format: 'uuid', description: 'Gets or sets the user id.' }), t.Null()]),
    ),
  },
  { additionalProperties: false, description: 'Open live stream dto.' },
)

export const VersionInfoSchema = t.Object(
  {
    VersionNumber: t.Optional(VersionSchema),
    changelog: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the changelog for this version.' }),
        t.Null(),
      ]),
    ),
    checksum: t.Optional(
      t.Union([t.String({ description: 'Gets or sets a checksum for the binary.' }), t.Null()]),
    ),
    repositoryName: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the repository name.' }), t.Null()]),
    ),
    repositoryUrl: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the repository url.' }), t.Null()]),
    ),
    sourceUrl: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the source URL.' }), t.Null()]),
    ),
    targetAbi: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the ABI that this version was built against.' }),
        t.Null(),
      ]),
    ),
    timestamp: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets a timestamp of when the binary was built.' }),
        t.Null(),
      ]),
    ),
    version: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the version.' }), t.Null()]),
    ),
  },
  {
    additionalProperties: false,
    description: 'Defines the MediaBrowser.Model.Updates.VersionInfo class.',
  },
)

export const PackageInfoSchema = t.Object(
  {
    category: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the category.' }), t.Null()]),
    ),
    description: t.Optional(
      t.Union([
        t.String({
          description:
            'Gets or sets a long description of the plugin containing features or helpful explanations.',
        }),
        t.Null(),
      ]),
    ),
    guid: t.Optional(
      t.Union([
        t.String({
          description:
            'Gets or sets the guid of the assembly associated with this plugin.\r\nThis is used to identify the proper item for automatic updates.',
        }),
        t.Null(),
      ]),
    ),
    imageUrl: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the image url for the package.' }), t.Null()]),
    ),
    name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    overview: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets a short overview of what the plugin does.' }),
        t.Null(),
      ]),
    ),
    owner: t.Optional(t.Union([t.String({ description: 'Gets or sets the owner.' }), t.Null()])),
    versions: t.Optional(
      t.Union([
        t.Array(VersionInfoSchema, { description: 'Gets or sets the versions.' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'Class PackageInfo.' },
)

export const PathSubstitutionSchema = t.Object(
  {
    From: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the value to substitute.' }), t.Null()]),
    ),
    To: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the value to substitution with.' }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    description: 'Defines the MediaBrowser.Model.Configuration.PathSubstitution.',
  },
)

export const PersonLookupInfoSchema = t.Object(
  {
    IndexNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    IsAutomated: t.Optional(t.Boolean()),
    MetadataCountryCode: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the metadata country code.' }), t.Null()]),
    ),
    MetadataLanguage: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the metadata language.' }), t.Null()]),
    ),
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    ParentIndexNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    Path: t.Optional(t.Union([t.String({ description: 'Gets or sets the path.' }), t.Null()])),
    PremiereDate: t.Optional(t.Union([t.Date(), t.Null()])),
    ProviderIds: t.Optional(
      t.Union([
        t.Record(t.String(), t.String(), { description: 'Gets or sets the provider ids.' }),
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
  },
  { additionalProperties: false },
)

export const PersonLookupInfoRemoteSearchQuerySchema = t.Object(
  {
    IncludeDisabledProviders: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
    ItemId: t.Optional(t.String({ format: 'uuid' })),
    SearchInfo: t.Optional(PersonLookupInfoSchema),
    SearchProviderName: t.Optional(
      t.Union([
        t.String({ description: 'Will only search within the given provider when set.' }),
        t.Null(),
      ]),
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
    UsersReset: t.Optional(
      t.Union([t.Array(t.String(), { description: 'Gets or sets the users reset.' }), t.Null()]),
    ),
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

export const PlayCommandSchema = t.UnionEnum(
  ['PlayNow', 'PlayNext', 'PlayLast', 'PlayInstantMix', 'PlayShuffle'],
  { description: 'Enum PlayCommand.', default: undefined },
)

export const PlayRequestSchema = t.Object(
  {
    AudioStreamIndex: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    ControllingUserId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets the controlling user identifier.' }),
    ),
    ItemIds: t.Optional(
      t.Union([
        t.Array(t.String({ format: 'uuid' }), { description: 'Gets or sets the item ids.' }),
        t.Null(),
      ]),
    ),
    MediaSourceId: t.Optional(t.Union([t.String(), t.Null()])),
    PlayCommand: t.Optional(PlayCommandSchema),
    StartIndex: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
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
    SubtitleStreamIndex: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'Class PlayRequest.' },
)

export const PlayRequestDtoSchema = t.Object(
  {
    PlayingItemPosition: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the position of the playing item in the queue.',
      }),
    ),
    PlayingQueue: t.Optional(
      t.Union([
        t.Array(t.String({ format: 'uuid' }), { description: 'Gets or sets the playing queue.' }),
        t.Null(),
      ]),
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
  { default: undefined },
)

export const PlaybackInfoDtoSchema = t.Object(
  {
    AllowAudioStreamCopy: t.Optional(
      t.Union([
        t.Boolean({
          description: 'Gets or sets a value indicating whether to allow audio stream copy.',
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
    AutoOpenLiveStream: t.Optional(
      t.Union([
        t.Boolean({
          description: 'Gets or sets a value indicating whether to auto open the live stream.',
        }),
        t.Null(),
      ]),
    ),
    DeviceProfile: t.Optional(DeviceProfileSchema),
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
    LiveStreamId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the live stream id.' }), t.Null()]),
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
    MediaSourceId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the media source id.' }), t.Null()]),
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
    UserId: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'Gets or sets the playback userId.' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'Plabyback info dto.' },
)

export const PlaybackInfoResponseSchema = t.Object(
  {
    ErrorCode: t.Optional(PlaybackErrorCodeSchema),
    MediaSources: t.Optional(
      t.Union([
        t.Array(MediaSourceInfoSchema, { description: 'Gets or sets the media sources.' }),
        t.Null(),
      ]),
    ),
    PlaySessionId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the play session identifier.' }), t.Null()]),
    ),
  },
  { additionalProperties: false, description: 'Class PlaybackInfoResponse.' },
)

export const PlaybackProgressInfoSchema = t.Object(
  {
    AspectRatio: t.Optional(t.Union([t.String(), t.Null()])),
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
    Brightness: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    CanSeek: t.Optional(
      t.Boolean({ description: 'Gets or sets a value indicating whether this instance can seek.' }),
    ),
    IsMuted: t.Optional(
      t.Boolean({ description: 'Gets or sets a value indicating whether this instance is muted.' }),
    ),
    IsPaused: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this instance is paused.',
      }),
    ),
    Item: t.Optional(BaseItemDtoSchema),
    ItemId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets the item identifier.' }),
    ),
    LiveStreamId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the live stream identifier.' }), t.Null()]),
    ),
    MediaSourceId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the media version identifier.' }), t.Null()]),
    ),
    NowPlayingQueue: t.Optional(t.Union([t.Array(QueueItemSchema), t.Null()])),
    PlayMethod: t.Optional(PlayMethodSchema),
    PlaySessionId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the play session identifier.' }), t.Null()]),
    ),
    PlaybackStartTimeTicks: t.Optional(
      t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
    ),
    PlaylistItemId: t.Optional(t.Union([t.String(), t.Null()])),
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
    RepeatMode: t.Optional(RepeatModeSchema),
    SessionId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the session id.' }), t.Null()]),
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
  },
  { additionalProperties: false, description: 'Class PlaybackProgressInfo.' },
)

export const PlaybackStartInfoSchema = t.Object(
  {
    AspectRatio: t.Optional(t.Union([t.String(), t.Null()])),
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
    Brightness: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    CanSeek: t.Optional(
      t.Boolean({ description: 'Gets or sets a value indicating whether this instance can seek.' }),
    ),
    IsMuted: t.Optional(
      t.Boolean({ description: 'Gets or sets a value indicating whether this instance is muted.' }),
    ),
    IsPaused: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this instance is paused.',
      }),
    ),
    Item: t.Optional(BaseItemDtoSchema),
    ItemId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets the item identifier.' }),
    ),
    LiveStreamId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the live stream identifier.' }), t.Null()]),
    ),
    MediaSourceId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the media version identifier.' }), t.Null()]),
    ),
    NowPlayingQueue: t.Optional(t.Union([t.Array(QueueItemSchema), t.Null()])),
    PlayMethod: t.Optional(PlayMethodSchema),
    PlaySessionId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the play session identifier.' }), t.Null()]),
    ),
    PlaybackStartTimeTicks: t.Optional(
      t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
    ),
    PlaylistItemId: t.Optional(t.Union([t.String(), t.Null()])),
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
    RepeatMode: t.Optional(RepeatModeSchema),
    SessionId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the session id.' }), t.Null()]),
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
  },
  { additionalProperties: false, description: 'Class PlaybackStartInfo.' },
)

export const PlaybackStopInfoSchema = t.Object(
  {
    Failed: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether this MediaBrowser.Model.Session.PlaybackStopInfo is failed.',
      }),
    ),
    Item: t.Optional(BaseItemDtoSchema),
    ItemId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets the item identifier.' }),
    ),
    LiveStreamId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the live stream identifier.' }), t.Null()]),
    ),
    MediaSourceId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the media version identifier.' }), t.Null()]),
    ),
    NextMediaType: t.Optional(t.Union([t.String(), t.Null()])),
    NowPlayingQueue: t.Optional(t.Union([t.Array(QueueItemSchema), t.Null()])),
    PlaySessionId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the play session identifier.' }), t.Null()]),
    ),
    PlaylistItemId: t.Optional(t.Union([t.String(), t.Null()])),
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
    SessionId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the session id.' }), t.Null()]),
    ),
  },
  { additionalProperties: false, description: 'Class PlaybackStopInfo.' },
)

export const PlaylistCreationResultSchema = t.Object(
  { Id: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])) },
  { additionalProperties: false },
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
    ControllingUserId: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the controlling user identifier.' }),
        t.Null(),
      ]),
    ),
    SeekPositionTicks: t.Optional(
      t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
    ),
  },
  { additionalProperties: false },
)

export const PluginStatusSchema = t.UnionEnum(
  ['Active', 'Restart', 'Deleted', 'Superceded', 'Malfunctioned', 'NotSupported', 'Disabled'],
  { description: 'Plugin load status.', default: undefined },
)

export const PluginInfoSchema = t.Object(
  {
    CanUninstall: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether the plugin can be uninstalled.',
      }),
    ),
    ConfigurationFileName: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the name of the configuration file.' }),
        t.Null(),
      ]),
    ),
    Description: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the description.' }), t.Null()]),
    ),
    HasImage: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this plugin has a valid image.',
      }),
    ),
    Id: t.Optional(t.String({ format: 'uuid', description: 'Gets or sets the unique id.' })),
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    Status: t.Optional(PluginStatusSchema),
    Version: t.Optional(VersionSchema),
  },
  {
    additionalProperties: false,
    description:
      'This is a serializable stub class that is used by the api to provide information about installed plugins.',
  },
)

export const PluginSecurityInfoSchema = t.Object(
  {
    IsMbSupporter: t.Optional(
      t.Boolean({ description: 'Gets or sets a value indicating whether is mb supporter.' }),
    ),
    SupporterKey: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the supporter key.' }), t.Null()]),
    ),
  },
  { additionalProperties: false, description: 'Plugin security info.' },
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
    detail: t.Optional(t.Union([t.String(), t.Null()])),
    instance: t.Optional(t.Union([t.String(), t.Null()])),
    status: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    type: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: t.Unknown() },
)

export const PublicSystemInfoSchema = t.Object(
  {
    Id: t.Optional(t.Union([t.String({ description: 'Gets or sets the id.' }), t.Null()])),
    LocalAddress: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the local address.' }), t.Null()]),
    ),
    OperatingSystem: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the operating system.' }), t.Null()]),
    ),
    ProductName: t.Optional(
      t.Union([
        t.String({
          description: 'Gets or sets the product name. This is the AssemblyProduct name.',
        }),
        t.Null(),
      ]),
    ),
    ServerName: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the name of the server.' }), t.Null()]),
    ),
    StartupWizardCompleted: t.Optional(
      t.Union([
        t.Boolean({
          description: 'Gets or sets a value indicating whether the startup wizard is completed.',
        }),
        t.Null(),
      ]),
    ),
    Version: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the server version.' }), t.Null()]),
    ),
  },
  { additionalProperties: false },
)

export const QueryFiltersSchema = t.Object(
  {
    Genres: t.Optional(t.Union([t.Array(NameGuidPairSchema), t.Null()])),
    Tags: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  },
  { additionalProperties: false },
)

export const QueryFiltersLegacySchema = t.Object(
  {
    Genres: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    OfficialRatings: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    Tags: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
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
      t.Union([
        t.Array(t.String({ format: 'uuid' }), {
          description: 'Gets or sets the items to enqueue.',
        }),
        t.Null(),
      ]),
    ),
    Mode: t.Optional(GroupQueueModeSchema),
  },
  { additionalProperties: false, description: 'Class QueueRequestDto.' },
)

export const QuickConnectDtoSchema = t.Object(
  { Token: t.String({ description: 'Gets or sets the quick connect token.' }) },
  { additionalProperties: false, description: 'The quick connect request body.' },
)

export const QuickConnectResultSchema = t.Object(
  {
    Authenticated: t.ReadonlyOptional(
      t.Boolean({
        description: 'Gets a value indicating whether this request is authorized.',
        readOnly: true,
      }),
    ),
    Authentication: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the private access token.' }), t.Null()]),
    ),
    Code: t.Optional(
      t.Union([
        t.String({
          description:
            'Gets or sets the user facing code used so the user can quickly differentiate this request from others.',
        }),
        t.Null(),
      ]),
    ),
    DateAdded: t.Optional(
      t.Union([
        t.Date({ description: 'Gets or sets the DateTime that this request was created.' }),
        t.Null(),
      ]),
    ),
    Error: t.Optional(
      t.Union([t.String({ description: 'Gets or sets an error message.' }), t.Null()]),
    ),
    Secret: t.Optional(
      t.Union([
        t.String({
          description:
            'Gets or sets the secret value used to uniquely identify this request. Can be used to retrieve authentication information.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    description: 'Stores the result of an incoming quick connect request.',
  },
)

export const QuickConnectStateSchema = t.UnionEnum(['Unavailable', 'Available', 'Active'], {
  description: 'Quick connect state.',
  default: undefined,
})

export const RatingTypeSchema = t.UnionEnum(['Score', 'Likes'], { default: undefined })

export const ReadyRequestDtoSchema = t.Object(
  {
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
    PositionTicks: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Gets or sets the position ticks.',
      }),
    ),
    When: t.Optional(
      t.Date({ description: 'Gets or sets when the request has been made by the client.' }),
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
    BaselineItemName: t.Optional(t.Union([t.String(), t.Null()])),
    CategoryId: t.Optional(t.String({ format: 'uuid' })),
    Items: t.Optional(t.Union([t.Array(BaseItemDtoSchema), t.Null()])),
    RecommendationType: t.Optional(RecommendationTypeSchema),
  },
  { additionalProperties: false },
)

export const RecordingStatusSchema = t.UnionEnum(
  ['New', 'InProgress', 'Completed', 'Cancelled', 'ConflictedOk', 'ConflictedNotOk', 'Error'],
  { default: undefined },
)

export const RemoteImageInfoSchema = t.Object(
  {
    CommunityRating: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'Gets or sets the community rating.' }),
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
    Language: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the language.' }), t.Null()]),
    ),
    ProviderName: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the name of the provider.' }), t.Null()]),
    ),
    RatingType: t.Optional(RatingTypeSchema),
    ThumbnailUrl: t.Optional(
      t.Union([
        t.String({ description: 'Gets a url used for previewing a smaller version.' }),
        t.Null(),
      ]),
    ),
    Type: t.Optional(ImageTypeSchema),
    Url: t.Optional(t.Union([t.String({ description: 'Gets or sets the URL.' }), t.Null()])),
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
    Providers: t.Optional(
      t.Union([t.Array(t.String(), { description: 'Gets or sets the providers.' }), t.Null()]),
    ),
    TotalRecordCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the total record count.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Class RemoteImageResult.' },
)

export const RemoteSearchResultSchema = t.Recursive((Self) =>
  t.Object(
    {
      AlbumArtist: t.Optional(Self),
      Artists: t.Optional(t.Union([t.Array(Self), t.Null()])),
      ImageUrl: t.Optional(t.Union([t.String(), t.Null()])),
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
      Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
      Overview: t.Optional(t.Union([t.String(), t.Null()])),
      ParentIndexNumber: t.Optional(
        t.Union([
          t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          t.Null(),
        ]),
      ),
      PremiereDate: t.Optional(t.Union([t.Date(), t.Null()])),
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
      ProviderIds: t.Optional(
        t.Union([
          t.Record(t.String(), t.String(), { description: 'Gets or sets the provider ids.' }),
          t.Null(),
        ]),
      ),
      SearchProviderName: t.Optional(t.Union([t.String(), t.Null()])),
    },
    { additionalProperties: false },
  ),
)

export const RemoteSubtitleInfoSchema = t.Object(
  {
    Author: t.Optional(t.Union([t.String(), t.Null()])),
    Comment: t.Optional(t.Union([t.String(), t.Null()])),
    CommunityRating: t.Optional(t.Union([t.Number({ format: 'float' }), t.Null()])),
    DateCreated: t.Optional(t.Union([t.Date(), t.Null()])),
    DownloadCount: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    Format: t.Optional(t.Union([t.String(), t.Null()])),
    Id: t.Optional(t.Union([t.String(), t.Null()])),
    IsHashMatch: t.Optional(t.Union([t.Boolean(), t.Null()])),
    Name: t.Optional(t.Union([t.String(), t.Null()])),
    ProviderName: t.Optional(t.Union([t.String(), t.Null()])),
    ThreeLetterISOLanguageName: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const RemoveFromPlaylistRequestDtoSchema = t.Object(
  {
    PlaylistItemIds: t.Optional(
      t.Union([
        t.Array(t.String({ format: 'uuid' }), {
          description: 'Gets or sets the playlist identifiers ot the items.',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'Class RemoveFromPlaylistRequestDto.' },
)

export const RepositoryInfoSchema = t.Object(
  {
    Enabled: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether the repository is enabled.',
      }),
    ),
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    Url: t.Optional(t.Union([t.String({ description: 'Gets or sets the URL.' }), t.Null()])),
  },
  { additionalProperties: false, description: 'Class RepositoryInfo.' },
)

export const SearchHintSchema = t.Object(
  {
    Album: t.Optional(t.Union([t.String({ description: 'Gets or sets the album.' }), t.Null()])),
    AlbumArtist: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the album artist.' }), t.Null()]),
    ),
    AlbumId: t.Optional(t.String({ format: 'uuid' })),
    Artists: t.Optional(
      t.Union([t.Array(t.String(), { description: 'Gets or sets the artists.' }), t.Null()]),
    ),
    BackdropImageItemId: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the backdrop image item identifier.' }),
        t.Null(),
      ]),
    ),
    BackdropImageTag: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the backdrop image tag.' }), t.Null()]),
    ),
    ChannelId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets the channel identifier.' }),
    ),
    ChannelName: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the name of the channel.' }), t.Null()]),
    ),
    EndDate: t.Optional(t.Union([t.Date(), t.Null()])),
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
    Id: t.Optional(t.String({ format: 'uuid' })),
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
    IsFolder: t.Optional(t.Union([t.Boolean(), t.Null()])),
    ItemId: t.Optional(t.String({ format: 'uuid', description: 'Gets or sets the item id.' })),
    MatchedTerm: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the matched term.' }), t.Null()]),
    ),
    MediaType: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the type of the media.' }), t.Null()]),
    ),
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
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
    PrimaryImageAspectRatio: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'Gets or sets the primary image aspect ratio.' }),
        t.Null(),
      ]),
    ),
    PrimaryImageTag: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the image tag.' }), t.Null()]),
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
    Series: t.Optional(t.Union([t.String({ description: 'Gets or sets the series.' }), t.Null()])),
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
    StartDate: t.Optional(t.Union([t.Date(), t.Null()])),
    Status: t.Optional(t.Union([t.String(), t.Null()])),
    ThumbImageItemId: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the thumb image item identifier.' }),
        t.Null(),
      ]),
    ),
    ThumbImageTag: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the thumb image tag.' }), t.Null()]),
    ),
    Type: t.Optional(t.Union([t.String({ description: 'Gets or sets the type.' }), t.Null()])),
  },
  { additionalProperties: false, description: 'Class SearchHintResult.' },
)

export const SearchHintResultSchema = t.Object(
  {
    SearchHints: t.Optional(
      t.Union([
        t.Array(SearchHintSchema, { description: 'Gets or sets the search hints.' }),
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

export const SendCommandTypeSchema = t.UnionEnum(['Unpause', 'Pause', 'Stop', 'Seek'], {
  description: 'Enum SendCommandType.',
  default: undefined,
})

export const SendCommandSchema = t.Object(
  {
    Command: t.Optional(SendCommandTypeSchema),
    EmittedAt: t.ReadonlyOptional(
      t.Date({
        description: 'Gets the UTC time when this command has been emitted.',
        readOnly: true,
      }),
    ),
    GroupId: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Gets the group identifier.', readOnly: true }),
    ),
    PlaylistItemId: t.ReadonlyOptional(
      t.String({
        format: 'uuid',
        description: 'Gets the playlist identifier of the playing item.',
        readOnly: true,
      }),
    ),
    PositionTicks: t.ReadonlyOptional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Gets the position ticks.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    When: t.Optional(
      t.Date({ description: 'Gets or sets the UTC time when to execute the command.' }),
    ),
  },
  { additionalProperties: false, description: 'Class SendCommand.' },
)

export const SeriesInfoSchema = t.Object(
  {
    IndexNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    IsAutomated: t.Optional(t.Boolean()),
    MetadataCountryCode: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the metadata country code.' }), t.Null()]),
    ),
    MetadataLanguage: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the metadata language.' }), t.Null()]),
    ),
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    ParentIndexNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    Path: t.Optional(t.Union([t.String({ description: 'Gets or sets the path.' }), t.Null()])),
    PremiereDate: t.Optional(t.Union([t.Date(), t.Null()])),
    ProviderIds: t.Optional(
      t.Union([
        t.Record(t.String(), t.String(), { description: 'Gets or sets the provider ids.' }),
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
  },
  { additionalProperties: false },
)

export const SeriesInfoRemoteSearchQuerySchema = t.Object(
  {
    IncludeDisabledProviders: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
    ItemId: t.Optional(t.String({ format: 'uuid' })),
    SearchInfo: t.Optional(SeriesInfoSchema),
    SearchProviderName: t.Optional(
      t.Union([
        t.String({ description: 'Will only search within the given provider when set.' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const SeriesStatusSchema = t.UnionEnum(['Continuing', 'Ended'], {
  description: 'Enum SeriesStatus.',
  default: undefined,
})

export const SeriesTimerInfoDtoSchema = t.Object(
  {
    ChannelId: t.Optional(t.String({ format: 'uuid', description: 'ChannelId of the recording.' })),
    ChannelName: t.Optional(
      t.Union([t.String({ description: 'ChannelName of the recording.' }), t.Null()]),
    ),
    ChannelPrimaryImageTag: t.Optional(t.Union([t.String(), t.Null()])),
    DayPattern: t.Optional(DayPatternSchema),
    Days: t.Optional(
      t.Union([t.Array(DayOfWeekSchema, { description: 'Gets or sets the days.' }), t.Null()]),
    ),
    EndDate: t.Optional(t.Date({ description: 'The end date of the recording, in UTC.' })),
    ExternalChannelId: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the external channel identifier.' }),
        t.Null(),
      ]),
    ),
    ExternalId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the external identifier.' }), t.Null()]),
    ),
    ExternalProgramId: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the external program identifier.' }),
        t.Null(),
      ]),
    ),
    Id: t.Optional(t.Union([t.String({ description: 'Id of the recording.' }), t.Null()])),
    ImageTags: t.Optional(
      t.Union([
        t.Record(t.String(), t.String(), { description: 'Gets or sets the image tags.' }),
        t.Null(),
      ]),
    ),
    IsPostPaddingRequired: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether this instance is post padding required.',
      }),
    ),
    IsPrePaddingRequired: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether this instance is pre padding required.',
      }),
    ),
    KeepUntil: t.Optional(KeepUntilSchema),
    KeepUpTo: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    Name: t.Optional(t.Union([t.String({ description: 'Name of the recording.' }), t.Null()])),
    Overview: t.Optional(
      t.Union([t.String({ description: 'Description of the recording.' }), t.Null()]),
    ),
    ParentBackdropImageTags: t.Optional(
      t.Union([
        t.Array(t.String(), { description: 'Gets or sets the parent backdrop image tags.' }),
        t.Null(),
      ]),
    ),
    ParentBackdropItemId: t.Optional(
      t.Union([
        t.String({
          description:
            'If the item does not have any backdrops, this will hold the Id of the Parent that has one.',
        }),
        t.Null(),
      ]),
    ),
    ParentPrimaryImageItemId: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the parent primary image item identifier.' }),
        t.Null(),
      ]),
    ),
    ParentPrimaryImageTag: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the parent primary image tag.' }), t.Null()]),
    ),
    ParentThumbImageTag: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the parent thumb image tag.' }), t.Null()]),
    ),
    ParentThumbItemId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the parent thumb item id.' }), t.Null()]),
    ),
    PostPaddingSeconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the post padding seconds.',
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
    Priority: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the priority.',
      }),
    ),
    ProgramId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the program identifier.' }), t.Null()]),
    ),
    RecordAnyChannel: t.Optional(
      t.Boolean({ description: 'Gets or sets a value indicating whether [record any channel].' }),
    ),
    RecordAnyTime: t.Optional(
      t.Boolean({ description: 'Gets or sets a value indicating whether [record any time].' }),
    ),
    RecordNewOnly: t.Optional(
      t.Boolean({ description: 'Gets or sets a value indicating whether [record new only].' }),
    ),
    ServerId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the server identifier.' }), t.Null()]),
    ),
    ServiceName: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the name of the service.' }), t.Null()]),
    ),
    SkipEpisodesInLibrary: t.Optional(t.Boolean()),
    StartDate: t.Optional(t.Date({ description: 'The start date of the recording, in UTC.' })),
    Type: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false, description: 'Class SeriesTimerInfoDto.' },
)

export const SeriesTimerInfoDtoQueryResultSchema = t.Object(
  {
    Items: t.Optional(
      t.Union([
        t.Array(SeriesTimerInfoDtoSchema, { description: 'Gets or sets the items.' }),
        t.Null(),
      ]),
    ),
    StartIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the first record in Items.',
      }),
    ),
    TotalRecordCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of records available.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ServerConfigurationSchema = t.Object(
  {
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
    AutoDiscovery: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether Autodiscovery is enabled.',
      }),
    ),
    AutoDiscoveryTracing: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether Autodiscovery tracing is enabled.',
      }),
    ),
    BaseUrl: t.Optional(t.Union([t.String(), t.Null()])),
    CachePath: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the cache path.' }), t.Null()]),
    ),
    CertificatePassword: t.Optional(
      t.Union([
        t.String({
          description:
            'Gets or sets the password required to access the X.509 certificate data in the file specified by MediaBrowser.Model.Configuration.ServerConfiguration.CertificatePath.',
        }),
        t.Null(),
      ]),
    ),
    CertificatePath: t.Optional(
      t.Union([
        t.String({
          description: 'Gets or sets the filesystem path of an X.509 certificate to use for SSL.',
        }),
        t.Null(),
      ]),
    ),
    CodecsUsed: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    ContentTypes: t.Optional(t.Union([t.Array(NameValuePairSchema), t.Null()])),
    CorsHosts: t.Optional(
      t.Union([t.Array(t.String(), { description: 'Gets or sets the cors hosts.' }), t.Null()]),
    ),
    DisableLiveTvChannelUserDataName: t.Optional(t.Boolean()),
    DisablePluginImages: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether plugin image should be disabled.',
      }),
    ),
    DisplaySpecialsWithinSeasons: t.Optional(t.Boolean()),
    EnableCaseSensitiveItemIds: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether [enable case sensitive item ids].',
      }),
    ),
    EnableDashboardResponseCaching: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether [enable dashboard response caching].\r\nAllows potential contributors without visual studio to modify production dashboard code and test changes.',
      }),
    ),
    EnableExternalContentInSuggestions: t.Optional(t.Boolean()),
    EnableFolderView: t.Optional(t.Boolean()),
    EnableGroupingIntoCollections: t.Optional(t.Boolean()),
    EnableHttps: t.Optional(
      t.Boolean({ description: 'Gets or sets a value indicating whether to use HTTPS.' }),
    ),
    EnableIPV4: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether IPV4 capability is enabled.',
      }),
    ),
    EnableIPV6: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether IPV6 capability is enabled.',
      }),
    ),
    EnableMetrics: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether to enable prometheus metrics exporting.',
      }),
    ),
    EnableMultiSocketBinding: t.ReadonlyOptional(
      t.Boolean({
        description: 'Gets a value indicating whether multi-socket binding is available.',
        readOnly: true,
      }),
    ),
    EnableNewOmdbSupport: t.Optional(t.Boolean()),
    EnableNormalizedItemByNameIds: t.Optional(t.Boolean()),
    EnableRemoteAccess: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether access outside of the LAN is permitted.',
      }),
    ),
    EnableSSDPTracing: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether detailed ssdp logs are sent to the console/log.\r\n"Emby.Dlna": "Debug" must be set in logging.default.json for this property to work.',
      }),
    ),
    EnableSimpleArtistDetection: t.Optional(t.Boolean()),
    EnableSlowResponseWarning: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether slow server responses should be logged as a warning.',
      }),
    ),
    EnableUPnP: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether to enable automatic port forwarding.',
      }),
    ),
    GatewayMonitorPeriod: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Gets or sets the time (in seconds) between the pings of SSDP gateway monitor.',
      }),
    ),
    HDHomerunPortRange: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the ports that HDHomerun uses.' }), t.Null()]),
    ),
    HttpServerPortNumber: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the HTTP server port number.',
      }),
    ),
    HttpsPortNumber: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the HTTPS server port number.',
      }),
    ),
    IgnoreVirtualInterfaces: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether address names that match MediaBrowser.Model.Configuration.ServerConfiguration.VirtualInterfaceNames should be Ignore for the purposes of binding.',
      }),
    ),
    ImageExtractionTimeoutMs: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ImageSavingConvention: t.Optional(ImageSavingConventionSchema),
    IsPortAuthorized: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this instance is port authorized.',
      }),
    ),
    IsRemoteIPFilterBlacklist: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether <seealso cref="P:MediaBrowser.Model.Configuration.ServerConfiguration.RemoteIPFilter" /> contains a blacklist or a whitelist. Default is a whitelist.',
      }),
    ),
    IsStartupWizardCompleted: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this instance is first run.',
      }),
    ),
    KnownProxies: t.Optional(
      t.Union([t.Array(t.String(), { description: 'Gets or sets the known proxies.' }), t.Null()]),
    ),
    LibraryMetadataRefreshConcurrency: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the how many metadata refreshes can run concurrently.',
      }),
    ),
    LibraryMonitorDelay: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Gets or sets the delay in seconds that we will wait after a file system change to try and discover what has been added/removed\r\nSome delay is necessary with some items because their creation is not atomic.  It involves the creation of several\r\ndifferent directories and files.',
      }),
    ),
    LibraryScanFanoutConcurrency: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the how the library scan fans out.',
      }),
    ),
    LocalNetworkAddresses: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'Gets or sets the interface addresses which Jellyfin will bind to. If empty, all interfaces will be used.',
        }),
        t.Null(),
      ]),
    ),
    LocalNetworkSubnets: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description: 'Gets or sets the subnets that are deemed to make up the LAN.',
        }),
        t.Null(),
      ]),
    ),
    LogFileRetentionDays: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the number of days we should retain log files.',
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
    MaxResumePct: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Gets or sets the maximum percentage of an item that can be played while still saving playstate. If this percentage is crossed playstate will be reset to the beginning and the item will be marked watched.',
      }),
    ),
    MetadataCountryCode: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the metadata country code.' }), t.Null()]),
    ),
    MetadataNetworkPath: t.Optional(t.Union([t.String(), t.Null()])),
    MetadataOptions: t.Optional(t.Union([t.Array(MetadataOptionsSchema), t.Null()])),
    MetadataPath: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the metadata path.' }), t.Null()]),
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
    MinResumeDurationSeconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Gets or sets the minimum duration that an item must have in order to be eligible for playstate updates..',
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
    PathSubstitutions: t.Optional(t.Union([t.Array(PathSubstitutionSchema), t.Null()])),
    PluginRepositories: t.Optional(t.Union([t.Array(RepositoryInfoSchema), t.Null()])),
    PreferredMetadataLanguage: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the preferred metadata language.' }),
        t.Null(),
      ]),
    ),
    PreviousVersion: t.Optional(VersionSchema),
    PreviousVersionStr: t.Optional(
      t.Union([
        t.String({
          description:
            "Gets or sets the stringified PreviousVersion to be stored/loaded,\r\nbecause System.Version itself isn't xml-serializable.",
        }),
        t.Null(),
      ]),
    ),
    PublicHttpsPort: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the public HTTPS port.',
      }),
    ),
    PublicPort: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the public mapped port.',
      }),
    ),
    PublishedServerUriBySubnet: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description: 'Gets or sets PublishedServerUri to advertise for specific subnets.',
        }),
        t.Null(),
      ]),
    ),
    QuickConnectAvailable: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether quick connect is available for use on this server.',
      }),
    ),
    RemoteClientBitrateLimit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    RemoteIPFilter: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'Gets or sets the filter for remote IP connectivity. Used in conjuntion with <seealso cref="P:MediaBrowser.Model.Configuration.ServerConfiguration.IsRemoteIPFilterBlacklist" />.',
        }),
        t.Null(),
      ]),
    ),
    RemoveOldPlugins: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether older plugins should automatically be deleted from the plugin folder.',
      }),
    ),
    RequireHttps: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether the server should force connections over HTTPS.',
      }),
    ),
    SSDPTracingFilter: t.Optional(
      t.Union([
        t.String({
          description:
            'Gets or sets a value indicating whether an IP address is to be used to filter the detailed ssdp logs that are being sent to the console/log.\r\nIf the setting "Emby.Dlna": "Debug" msut be set in logging.default.json for this property to work.',
        }),
        t.Null(),
      ]),
    ),
    SaveMetadataHidden: t.Optional(t.Boolean()),
    ServerName: t.Optional(t.Union([t.String(), t.Null()])),
    SkipDeserializationForBasicTypes: t.Optional(t.Boolean()),
    SlowResponseThresholdMs: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Gets or sets the threshold for the slow response time warning in ms.',
      }),
    ),
    SortRemoveCharacters: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description: 'Gets or sets characters to be removed from strings to create a sort name.',
        }),
        t.Null(),
      ]),
    ),
    SortRemoveWords: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description: 'Gets or sets words to be removed from strings to create a sort name.',
        }),
        t.Null(),
      ]),
    ),
    SortReplaceCharacters: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            "Gets or sets characters to be replaced with a ' ' in strings to create a sort name.",
        }),
        t.Null(),
      ]),
    ),
    TrustAllIP6Interfaces: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether all IPv6 interfaces should be treated as on the internal network.\r\nDepending on the address range implemented ULA ranges might not be used.',
      }),
    ),
    UDPPortRange: t.Optional(
      t.Union([t.String({ description: 'Gets or sets client udp port range.' }), t.Null()]),
    ),
    UDPSendCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the number of times SSDP UDP messages are sent.',
      }),
    ),
    UDPSendDelay: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the delay between each groups of SSDP messages (in ms).',
      }),
    ),
    UICulture: t.Optional(t.Union([t.String(), t.Null()])),
    UPnPCreateHttpPortMap: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether the http port should be mapped as part of UPnP automatic port forwarding.',
      }),
    ),
    UninstalledPlugins: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    VirtualInterfaceNames: t.Optional(
      t.Union([
        t.String({
          description:
            'Gets or sets a value indicating the interfaces that should be ignored. The list can be comma separated. <seealso cref="P:MediaBrowser.Model.Configuration.ServerConfiguration.IgnoreVirtualInterfaces" />.',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'Represents the server configuration.' },
)

export const SetChannelMappingDtoSchema = t.Object(
  {
    ProviderChannelId: t.String({ description: 'Gets or sets the provider channel id.' }),
    ProviderId: t.String({ description: 'Gets or sets the provider id.' }),
    TunerChannelId: t.String({ description: 'Gets or sets the tuner channel id.' }),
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
    Id: t.Optional(t.Union([t.String({ description: 'Gets or sets view option id.' }), t.Null()])),
    Name: t.Optional(
      t.Union([t.String({ description: 'Gets or sets view option name.' }), t.Null()]),
    ),
  },
  { additionalProperties: false, description: 'Special view option dto.' },
)

export const StartupConfigurationDtoSchema = t.Object(
  {
    MetadataCountryCode: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the metadata country code.' }), t.Null()]),
    ),
    PreferredMetadataLanguage: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the preferred language for the metadata.' }),
        t.Null(),
      ]),
    ),
    UICulture: t.Optional(
      t.Union([t.String({ description: 'Gets or sets UI language culture.' }), t.Null()]),
    ),
  },
  { additionalProperties: false, description: 'The startup configuration DTO.' },
)

export const StartupRemoteAccessDtoSchema = t.Object(
  {
    EnableAutomaticPortMapping: t.Boolean({
      description: 'Gets or sets a value indicating whether enable automatic port mapping.',
    }),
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
    CachePath: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the cache path.' }), t.Null()]),
    ),
    CanLaunchWebBrowser: t.Optional(t.Boolean()),
    CanSelfRestart: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this instance can self restart.',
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
    EncoderLocation: t.Optional(FFmpegLocationSchema),
    HasPendingRestart: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this instance has pending restart.',
      }),
    ),
    HasUpdateAvailable: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this instance has update available.',
      }),
    ),
    Id: t.Optional(t.Union([t.String({ description: 'Gets or sets the id.' }), t.Null()])),
    InternalMetadataPath: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the internal metadata path.' }), t.Null()]),
    ),
    IsShuttingDown: t.Optional(t.Boolean()),
    ItemsByNamePath: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the items by name path.' }), t.Null()]),
    ),
    LocalAddress: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the local address.' }), t.Null()]),
    ),
    LogPath: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the log path.' }), t.Null()]),
    ),
    OperatingSystem: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the operating system.' }), t.Null()]),
    ),
    OperatingSystemDisplayName: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the display name of the operating system.' }),
        t.Null(),
      ]),
    ),
    PackageName: t.Optional(
      t.Union([t.String({ description: 'Get or sets the package name.' }), t.Null()]),
    ),
    ProductName: t.Optional(
      t.Union([
        t.String({
          description: 'Gets or sets the product name. This is the AssemblyProduct name.',
        }),
        t.Null(),
      ]),
    ),
    ProgramDataPath: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the program data path.' }), t.Null()]),
    ),
    ServerName: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the name of the server.' }), t.Null()]),
    ),
    StartupWizardCompleted: t.Optional(
      t.Union([
        t.Boolean({
          description: 'Gets or sets a value indicating whether the startup wizard is completed.',
        }),
        t.Null(),
      ]),
    ),
    SupportsLibraryMonitor: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether [supports library monitor].',
      }),
    ),
    SystemArchitecture: t.Optional(ArchitectureSchema),
    TranscodingTempPath: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the transcode path.' }), t.Null()]),
    ),
    Version: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the server version.' }), t.Null()]),
    ),
    WebPath: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the web UI resources path.' }), t.Null()]),
    ),
    WebSocketPortNumber: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the web socket port number.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Class SystemInfo.' },
)

export const TaskCompletionStatusSchema = t.UnionEnum(
  ['Completed', 'Failed', 'Cancelled', 'Aborted'],
  { description: 'Enum TaskCompletionStatus.', default: undefined },
)

export const TaskResultSchema = t.Object(
  {
    EndTimeUtc: t.Optional(t.Date({ description: 'Gets or sets the end time UTC.' })),
    ErrorMessage: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the error message.' }), t.Null()]),
    ),
    Id: t.Optional(t.Union([t.String({ description: 'Gets or sets the id.' }), t.Null()])),
    Key: t.Optional(t.Union([t.String({ description: 'Gets or sets the key.' }), t.Null()])),
    LongErrorMessage: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the long error message.' }), t.Null()]),
    ),
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    StartTimeUtc: t.Optional(t.Date({ description: 'Gets or sets the start time UTC.' })),
    Status: t.Optional(TaskCompletionStatusSchema),
  },
  { additionalProperties: false, description: 'Class TaskExecutionInfo.' },
)

export const TaskStateSchema = t.UnionEnum(['Idle', 'Cancelling', 'Running'], {
  description: 'Enum TaskState.',
  default: undefined,
})

export const TaskTriggerInfoSchema = t.Object(
  {
    DayOfWeek: t.Optional(DayOfWeekSchema),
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
    Type: t.Optional(t.Union([t.String({ description: 'Gets or sets the type.' }), t.Null()])),
  },
  { additionalProperties: false, description: 'Class TaskTriggerInfo.' },
)

export const TaskInfoSchema = t.Object(
  {
    Category: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the category.' }), t.Null()]),
    ),
    CurrentProgressPercentage: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'Gets or sets the progress.' }),
        t.Null(),
      ]),
    ),
    Description: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the description.' }), t.Null()]),
    ),
    Id: t.Optional(t.Union([t.String({ description: 'Gets or sets the id.' }), t.Null()])),
    IsHidden: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this instance is hidden.',
      }),
    ),
    Key: t.Optional(t.Union([t.String({ description: 'Gets or sets the key.' }), t.Null()])),
    LastExecutionResult: t.Optional(TaskResultSchema),
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    State: t.Optional(TaskStateSchema),
    Triggers: t.Optional(
      t.Union([
        t.Array(TaskTriggerInfoSchema, { description: 'Gets or sets the triggers.' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'Class TaskInfo.' },
)

export const TimerEventInfoSchema = t.Object(
  {
    Id: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
    ProgramId: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  },
  { additionalProperties: false },
)

export const TimerInfoDtoSchema = t.Object(
  {
    ChannelId: t.Optional(t.String({ format: 'uuid', description: 'ChannelId of the recording.' })),
    ChannelName: t.Optional(
      t.Union([t.String({ description: 'ChannelName of the recording.' }), t.Null()]),
    ),
    ChannelPrimaryImageTag: t.Optional(t.Union([t.String(), t.Null()])),
    EndDate: t.Optional(t.Date({ description: 'The end date of the recording, in UTC.' })),
    ExternalChannelId: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the external channel identifier.' }),
        t.Null(),
      ]),
    ),
    ExternalId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the external identifier.' }), t.Null()]),
    ),
    ExternalProgramId: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the external program identifier.' }),
        t.Null(),
      ]),
    ),
    ExternalSeriesTimerId: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the external series timer identifier.' }),
        t.Null(),
      ]),
    ),
    Id: t.Optional(t.Union([t.String({ description: 'Id of the recording.' }), t.Null()])),
    IsPostPaddingRequired: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether this instance is post padding required.',
      }),
    ),
    IsPrePaddingRequired: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether this instance is pre padding required.',
      }),
    ),
    KeepUntil: t.Optional(KeepUntilSchema),
    Name: t.Optional(t.Union([t.String({ description: 'Name of the recording.' }), t.Null()])),
    Overview: t.Optional(
      t.Union([t.String({ description: 'Description of the recording.' }), t.Null()]),
    ),
    ParentBackdropImageTags: t.Optional(
      t.Union([
        t.Array(t.String(), { description: 'Gets or sets the parent backdrop image tags.' }),
        t.Null(),
      ]),
    ),
    ParentBackdropItemId: t.Optional(
      t.Union([
        t.String({
          description:
            'If the item does not have any backdrops, this will hold the Id of the Parent that has one.',
        }),
        t.Null(),
      ]),
    ),
    PostPaddingSeconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the post padding seconds.',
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
    Priority: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the priority.',
      }),
    ),
    ProgramId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the program identifier.' }), t.Null()]),
    ),
    ProgramInfo: t.Optional(BaseItemDtoSchema),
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
    SeriesTimerId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the series timer identifier.' }), t.Null()]),
    ),
    ServerId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the server identifier.' }), t.Null()]),
    ),
    ServiceName: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the name of the service.' }), t.Null()]),
    ),
    StartDate: t.Optional(t.Date({ description: 'The start date of the recording, in UTC.' })),
    Status: t.Optional(RecordingStatusSchema),
    Type: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const TimerInfoDtoQueryResultSchema = t.Object(
  {
    Items: t.Optional(
      t.Union([t.Array(TimerInfoDtoSchema, { description: 'Gets or sets the items.' }), t.Null()]),
    ),
    StartIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the first record in Items.',
      }),
    ),
    TotalRecordCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of records available.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const TrailerInfoSchema = t.Object(
  {
    IndexNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    IsAutomated: t.Optional(t.Boolean()),
    MetadataCountryCode: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the metadata country code.' }), t.Null()]),
    ),
    MetadataLanguage: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the metadata language.' }), t.Null()]),
    ),
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    ParentIndexNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    Path: t.Optional(t.Union([t.String({ description: 'Gets or sets the path.' }), t.Null()])),
    PremiereDate: t.Optional(t.Union([t.Date(), t.Null()])),
    ProviderIds: t.Optional(
      t.Union([
        t.Record(t.String(), t.String(), { description: 'Gets or sets the provider ids.' }),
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
  },
  { additionalProperties: false },
)

export const TrailerInfoRemoteSearchQuerySchema = t.Object(
  {
    IncludeDisabledProviders: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
    ItemId: t.Optional(t.String({ format: 'uuid' })),
    SearchInfo: t.Optional(TrailerInfoSchema),
    SearchProviderName: t.Optional(
      t.Union([
        t.String({ description: 'Will only search within the given provider when set.' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const TunerHostInfoSchema = t.Object(
  {
    AllowHWTranscoding: t.Optional(t.Boolean()),
    DeviceId: t.Optional(t.Union([t.String(), t.Null()])),
    EnableStreamLooping: t.Optional(t.Boolean()),
    FriendlyName: t.Optional(t.Union([t.String(), t.Null()])),
    Id: t.Optional(t.Union([t.String(), t.Null()])),
    ImportFavoritesOnly: t.Optional(t.Boolean()),
    Source: t.Optional(t.Union([t.String(), t.Null()])),
    TunerCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    Type: t.Optional(t.Union([t.String(), t.Null()])),
    Url: t.Optional(t.Union([t.String(), t.Null()])),
    UserAgent: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const UpdateLibraryOptionsDtoSchema = t.Object(
  {
    Id: t.Optional(t.String({ format: 'uuid', description: 'Gets or sets the library item id.' })),
    LibraryOptions: t.Optional(LibraryOptionsSchema),
  },
  { additionalProperties: false, description: 'Update library options dto.' },
)

export const UpdateUserEasyPasswordSchema = t.Object(
  {
    NewPassword: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the new sha1-hashed password.' }), t.Null()]),
    ),
    NewPw: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the new password.' }), t.Null()]),
    ),
    ResetPassword: t.Optional(
      t.Boolean({ description: 'Gets or sets a value indicating whether to reset the password.' }),
    ),
  },
  { additionalProperties: false, description: 'The update user easy password request body.' },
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
    Data: t.String({ description: 'Gets or sets the subtitle data.' }),
    Format: t.String({ description: 'Gets or sets the subtitle format.' }),
    IsForced: t.Boolean({
      description: 'Gets or sets a value indicating whether the subtitle is forced.',
    }),
    Language: t.String({ description: 'Gets or sets the subtitle language.' }),
  },
  { additionalProperties: false, description: 'Upload subtitles dto.' },
)

export const UtcTimeResponseSchema = t.Object(
  {
    RequestReceptionTime: t.ReadonlyOptional(
      t.Date({ description: 'Gets the UTC time when request has been received.', readOnly: true }),
    ),
    ResponseTransmissionTime: t.ReadonlyOptional(
      t.Date({ description: 'Gets the UTC time when response has been sent.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'Class UtcTimeResponse.' },
)

export const ValidatePathDtoSchema = t.Object(
  {
    IsFile: t.Optional(
      t.Union([t.Boolean({ description: 'Gets or sets is path file.' }), t.Null()]),
    ),
    Path: t.Optional(t.Union([t.String({ description: 'Gets or sets the path.' }), t.Null()])),
    ValidateWritable: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether validate if path is writable.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Validate path object.' },
)

export const VirtualFolderInfoSchema = t.Object(
  {
    CollectionType: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the type of the collection.' }), t.Null()]),
    ),
    ItemId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the item identifier.' }), t.Null()]),
    ),
    LibraryOptions: t.Optional(LibraryOptionsSchema),
    Locations: t.Optional(
      t.Union([t.Array(t.String(), { description: 'Gets or sets the locations.' }), t.Null()]),
    ),
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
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

export const WakeOnLanInfoSchema = t.Object(
  {
    MacAddress: t.Optional(
      t.Union([t.String({ description: 'Gets the MAC address of the device.' }), t.Null()]),
    ),
    Port: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the wake-on-LAN port.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Provides the MAC address and port for wake-on-LAN functionality.',
  },
)
