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
    v.strictObject({
      DayOfWeek: DynamicDayOfWeekSchema,
      EndHour: v.pipe(v.number(), v.description('Gets or sets the end hour.')),
      Id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Gets or sets the id of this instance.'),
        v.metadata({ readOnly: true }),
      ),
      StartHour: v.pipe(v.number(), v.description('Gets or sets the start hour.')),
      UserId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Gets or sets the id of the associated user.'),
        v.metadata({ readOnly: true }),
      ),
    }),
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
  v.partial(
    v.strictObject({
      Date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Gets or sets the date.'),
      ),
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
      ItemId: v.pipe(v.nullable(v.string()), v.description('Gets or sets the item identifier.')),
      Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
      Overview: v.pipe(v.nullable(v.string()), v.description('Gets or sets the overview.')),
      Severity: LogLevelSchema,
      ShortOverview: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the short overview.'),
      ),
      Type: v.pipe(v.nullable(v.string()), v.description('Gets or sets the type.')),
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
    }),
  ),
  v.metadata({ ref: 'ActivityLogEntry' }),
)

export type ActivityLogEntry = v.InferOutput<typeof ActivityLogEntrySchema>

export const ActivityLogEntryQueryResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      Items: v.pipe(
        v.nullable(v.array(ActivityLogEntrySchema)),
        v.description('Gets or sets the items.'),
      ),
      StartIndex: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The index of the first record in Items.'),
      ),
      TotalRecordCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of records available.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ActivityLogEntryQueryResult' }),
)

export type ActivityLogEntryQueryResult = v.InferOutput<typeof ActivityLogEntryQueryResultSchema>

export const MediaPathInfoSchema = v.pipe(
  v.partial(v.strictObject({ NetworkPath: v.nullable(v.string()), Path: v.nullable(v.string()) })),
  v.metadata({ ref: 'MediaPathInfo' }),
)

export type MediaPathInfo = v.InferOutput<typeof MediaPathInfoSchema>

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
      Limit: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Gets or sets the limit.'),
      ),
      MinWidth: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Gets or sets the minimum width.'),
      ),
      Type: ImageTypeSchema,
    }),
  ),
  v.metadata({ ref: 'ImageOption' }),
)

export type ImageOption = v.InferOutput<typeof ImageOptionSchema>

export const TypeOptionsSchema = v.pipe(
  v.partial(
    v.strictObject({
      ImageFetcherOrder: v.nullable(v.array(v.string())),
      ImageFetchers: v.nullable(v.array(v.string())),
      ImageOptions: v.nullable(v.array(ImageOptionSchema)),
      MetadataFetcherOrder: v.nullable(v.array(v.string())),
      MetadataFetchers: v.nullable(v.array(v.string())),
      Type: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'TypeOptions' }),
)

export type TypeOptions = v.InferOutput<typeof TypeOptionsSchema>

export const LibraryOptionsSchema = v.pipe(
  v.partial(
    v.strictObject({
      AutomaticRefreshIntervalDays: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      DisabledLocalMetadataReaders: v.nullable(v.array(v.string())),
      DisabledSubtitleFetchers: v.nullable(v.array(v.string())),
      EnableAutomaticSeriesGrouping: v.boolean(),
      EnableChapterImageExtraction: v.boolean(),
      EnableEmbeddedEpisodeInfos: v.boolean(),
      EnableEmbeddedTitles: v.boolean(),
      EnableInternetProviders: v.boolean(),
      EnablePhotos: v.boolean(),
      EnableRealtimeMonitor: v.boolean(),
      ExtractChapterImagesDuringLibraryScan: v.boolean(),
      LocalMetadataReaderOrder: v.nullable(v.array(v.string())),
      MetadataCountryCode: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the metadata country code.'),
      ),
      MetadataSavers: v.nullable(v.array(v.string())),
      PathInfos: v.nullable(v.array(MediaPathInfoSchema)),
      PreferredMetadataLanguage: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the preferred metadata language.'),
      ),
      RequirePerfectSubtitleMatch: v.boolean(),
      SaveLocalMetadata: v.boolean(),
      SaveSubtitlesWithMedia: v.boolean(),
      SeasonZeroDisplayName: v.nullable(v.string()),
      SkipSubtitlesIfAudioTrackMatches: v.boolean(),
      SkipSubtitlesIfEmbeddedSubtitlesPresent: v.boolean(),
      SubtitleDownloadLanguages: v.nullable(v.array(v.string())),
      SubtitleFetcherOrder: v.nullable(v.array(v.string())),
      TypeOptions: v.nullable(v.array(TypeOptionsSchema)),
    }),
  ),
  v.metadata({ ref: 'LibraryOptions' }),
)

export type LibraryOptions = v.InferOutput<typeof LibraryOptionsSchema>

export const AddVirtualFolderDtoSchema = v.pipe(
  v.pipe(
    v.partial(v.strictObject({ LibraryOptions: LibraryOptionsSchema })),
    v.description('Add virtual folder dto.'),
  ),
  v.metadata({ ref: 'AddVirtualFolderDto' }),
)

export type AddVirtualFolderDto = v.InferOutput<typeof AddVirtualFolderDtoSchema>

export const SongInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      Album: v.nullable(v.string()),
      AlbumArtists: v.nullable(v.array(v.string())),
      Artists: v.nullable(v.array(v.string())),
      IndexNumber: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      IsAutomated: v.boolean(),
      MetadataCountryCode: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the metadata country code.'),
      ),
      MetadataLanguage: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the metadata language.'),
      ),
      Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
      ParentIndexNumber: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      Path: v.pipe(v.nullable(v.string()), v.description('Gets or sets the path.')),
      PremiereDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      ProviderIds: v.pipe(
        v.nullable(v.record(v.string(), v.string())),
        v.description('Gets or sets the provider ids.'),
      ),
      Year: v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description('Gets or sets the year.'),
      ),
    }),
  ),
  v.metadata({ ref: 'SongInfo' }),
)

export type SongInfo = v.InferOutput<typeof SongInfoSchema>

export const AlbumInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      AlbumArtists: v.pipe(
        v.nullable(v.array(v.string())),
        v.description('Gets or sets the album artist.'),
      ),
      ArtistProviderIds: v.pipe(
        v.nullable(v.record(v.string(), v.string())),
        v.description('Gets or sets the artist provider ids.'),
      ),
      IndexNumber: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      IsAutomated: v.boolean(),
      MetadataCountryCode: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the metadata country code.'),
      ),
      MetadataLanguage: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the metadata language.'),
      ),
      Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
      ParentIndexNumber: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      Path: v.pipe(v.nullable(v.string()), v.description('Gets or sets the path.')),
      PremiereDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      ProviderIds: v.pipe(
        v.nullable(v.record(v.string(), v.string())),
        v.description('Gets or sets the provider ids.'),
      ),
      SongInfos: v.nullable(v.array(SongInfoSchema)),
      Year: v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description('Gets or sets the year.'),
      ),
    }),
  ),
  v.metadata({ ref: 'AlbumInfo' }),
)

export type AlbumInfo = v.InferOutput<typeof AlbumInfoSchema>

export const AlbumInfoRemoteSearchQuerySchema = v.pipe(
  v.partial(
    v.strictObject({
      IncludeDisabledProviders: v.pipe(
        v.boolean(),
        v.description(
          'Gets or sets a value indicating whether disabled providers should be included.',
        ),
      ),
      ItemId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      SearchInfo: AlbumInfoSchema,
      SearchProviderName: v.pipe(
        v.nullable(v.string()),
        v.description('Will only search within the given provider when set.'),
      ),
    }),
  ),
  v.metadata({ ref: 'AlbumInfoRemoteSearchQuery' }),
)

export type AlbumInfoRemoteSearchQuery = v.InferOutput<typeof AlbumInfoRemoteSearchQuerySchema>

export const DayOfWeekSchema = v.pipe(
  v.picklist(['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']),
  v.metadata({ ref: 'DayOfWeek' }),
)

export type DayOfWeek = v.InferOutput<typeof DayOfWeekSchema>

export const NameGuidPairSchema = v.pipe(
  v.partial(
    v.strictObject({
      Id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      Name: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'NameGuidPair' }),
)

export type NameGuidPair = v.InferOutput<typeof NameGuidPairSchema>

export const ProgramAudioSchema = v.pipe(
  v.picklist(['Mono', 'Stereo', 'Dolby', 'DolbyDigital', 'Thx', 'Atmos']),
  v.metadata({ ref: 'ProgramAudio' }),
)

export type ProgramAudio = v.InferOutput<typeof ProgramAudioSchema>

export const ChannelTypeSchema = v.pipe(
  v.pipe(v.picklist(['TV', 'Radio']), v.description('Enum ChannelType.')),
  v.metadata({ ref: 'ChannelType' }),
)

export type ChannelType = v.InferOutput<typeof ChannelTypeSchema>

export const ChapterInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        ImageDateModified: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        ImagePath: v.pipe(v.nullable(v.string()), v.description('Gets or sets the image path.')),
        ImageTag: v.nullable(v.string()),
        Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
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
    v.description('Class ChapterInfo.'),
  ),
  v.metadata({ ref: 'ChapterInfo' }),
)

export type ChapterInfo = v.InferOutput<typeof ChapterInfoSchema>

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

export const IsoTypeSchema = v.pipe(
  v.pipe(v.picklist(['Dvd', 'BluRay']), v.description('Enum IsoType.')),
  v.metadata({ ref: 'IsoType' }),
)

export type IsoType = v.InferOutput<typeof IsoTypeSchema>

export const LocationTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['FileSystem', 'Remote', 'Virtual', 'Offline']),
    v.description('Enum LocationType.'),
  ),
  v.metadata({ ref: 'LocationType' }),
)

export type LocationType = v.InferOutput<typeof LocationTypeSchema>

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

export const MediaProtocolSchema = v.pipe(
  v.picklist(['File', 'Http', 'Rtmp', 'Rtsp', 'Udp', 'Rtp', 'Ftp']),
  v.metadata({ ref: 'MediaProtocol' }),
)

export type MediaProtocol = v.InferOutput<typeof MediaProtocolSchema>

export const MediaAttachmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Codec: v.pipe(v.nullable(v.string()), v.description('Gets or sets the codec.')),
        CodecTag: v.pipe(v.nullable(v.string()), v.description('Gets or sets the codec tag.')),
        Comment: v.pipe(v.nullable(v.string()), v.description('Gets or sets the comment.')),
        DeliveryUrl: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the delivery URL.'),
        ),
        FileName: v.pipe(v.nullable(v.string()), v.description('Gets or sets the filename.')),
        Index: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the index.'),
        ),
        MimeType: v.pipe(v.nullable(v.string()), v.description('Gets or sets the MIME type.')),
      }),
    ),
    v.description('Class MediaAttachment.'),
  ),
  v.metadata({ ref: 'MediaAttachment' }),
)

export type MediaAttachment = v.InferOutput<typeof MediaAttachmentSchema>

export const SubtitleDeliveryMethodSchema = v.pipe(
  v.picklist(['Encode', 'Embed', 'External', 'Hls']),
  v.metadata({ ref: 'SubtitleDeliveryMethod' }),
)

export type SubtitleDeliveryMethod = v.InferOutput<typeof SubtitleDeliveryMethodSchema>

export const MediaStreamTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['Audio', 'Video', 'Subtitle', 'EmbeddedImage']),
    v.description('Enum MediaStreamType.'),
  ),
  v.metadata({ ref: 'MediaStreamType' }),
)

export type MediaStreamType = v.InferOutput<typeof MediaStreamTypeSchema>

export const MediaStreamSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        AspectRatio: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the aspect ratio.'),
        ),
        AverageFrameRate: v.pipe(
          v.nullable(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
          ),
          v.description('Gets or sets the average frame rate.'),
        ),
        BitDepth: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the bit depth.'),
        ),
        BitRate: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the bit rate.'),
        ),
        ChannelLayout: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the channel layout.'),
        ),
        Channels: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the channels.'),
        ),
        Codec: v.pipe(v.nullable(v.string()), v.description('Gets or sets the codec.')),
        CodecTag: v.pipe(v.nullable(v.string()), v.description('Gets or sets the codec tag.')),
        CodecTimeBase: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the codec time base.'),
        ),
        ColorPrimaries: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the color primaries.'),
        ),
        ColorRange: v.pipe(v.nullable(v.string()), v.description('Gets or sets the color range.')),
        ColorSpace: v.pipe(v.nullable(v.string()), v.description('Gets or sets the color space.')),
        ColorTransfer: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the color transfer.'),
        ),
        Comment: v.pipe(v.nullable(v.string()), v.description('Gets or sets the comment.')),
        DeliveryMethod: SubtitleDeliveryMethodSchema,
        DeliveryUrl: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the delivery URL.'),
        ),
        DisplayTitle: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
        Height: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the height.'),
        ),
        Index: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the index.'),
        ),
        IsAVC: v.nullable(v.boolean()),
        IsAnamorphic: v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets a value indicating whether this instance is anamorphic.'),
        ),
        IsDefault: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether this instance is default.'),
        ),
        IsExternal: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether this instance is external.'),
        ),
        IsExternalUrl: v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets a value indicating whether this instance is external URL.'),
        ),
        IsForced: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether this instance is forced.'),
        ),
        IsInterlaced: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether this instance is interlaced.'),
        ),
        IsTextSubtitleStream: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
        Language: v.pipe(v.nullable(v.string()), v.description('Gets or sets the language.')),
        Level: v.pipe(v.nullable(v.number()), v.description('Gets or sets the level.')),
        NalLengthSize: v.nullable(v.string()),
        PacketLength: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the length of the packet.'),
        ),
        Path: v.pipe(v.nullable(v.string()), v.description('Gets or sets the filename.')),
        PixelFormat: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the pixel format.'),
        ),
        Profile: v.pipe(v.nullable(v.string()), v.description('Gets or sets the profile.')),
        RealFrameRate: v.pipe(
          v.nullable(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
          ),
          v.description('Gets or sets the real frame rate.'),
        ),
        RefFrames: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the reference frames.'),
        ),
        SampleRate: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the sample rate.'),
        ),
        Score: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the score.'),
        ),
        SupportsExternalStream: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether [supports external stream].'),
        ),
        TimeBase: v.pipe(v.nullable(v.string()), v.description('Gets or sets the time base.')),
        Title: v.pipe(v.nullable(v.string()), v.description('Gets or sets the title.')),
        Type: MediaStreamTypeSchema,
        VideoRange: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the video range.'),
          v.metadata({ readOnly: true }),
        ),
        Width: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the width.'),
        ),
        localizedDefault: v.nullable(v.string()),
        localizedForced: v.nullable(v.string()),
        localizedUndefined: v.nullable(v.string()),
      }),
    ),
    v.description('Class MediaStream.'),
  ),
  v.metadata({ ref: 'MediaStream' }),
)

export type MediaStream = v.InferOutput<typeof MediaStreamSchema>

export const TransportStreamTimestampSchema = v.pipe(
  v.picklist(['None', 'Zero', 'Valid']),
  v.metadata({ ref: 'TransportStreamTimestamp' }),
)

export type TransportStreamTimestamp = v.InferOutput<typeof TransportStreamTimestampSchema>

export const MediaSourceTypeSchema = v.pipe(
  v.picklist(['Default', 'Grouping', 'Placeholder']),
  v.metadata({ ref: 'MediaSourceType' }),
)

export type MediaSourceType = v.InferOutput<typeof MediaSourceTypeSchema>

export const Video3DFormatSchema = v.pipe(
  v.picklist(['HalfSideBySide', 'FullSideBySide', 'FullTopAndBottom', 'HalfTopAndBottom', 'MVC']),
  v.metadata({ ref: 'Video3DFormat' }),
)

export type Video3DFormat = v.InferOutput<typeof Video3DFormatSchema>

export const VideoTypeSchema = v.pipe(
  v.pipe(v.picklist(['VideoFile', 'Iso', 'Dvd', 'BluRay']), v.description('Enum VideoType.')),
  v.metadata({ ref: 'VideoType' }),
)

export type VideoType = v.InferOutput<typeof VideoTypeSchema>

export const MediaSourceInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      AnalyzeDurationMs: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      Bitrate: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      BufferMs: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      Container: v.nullable(v.string()),
      DefaultAudioStreamIndex: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      DefaultSubtitleStreamIndex: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      ETag: v.nullable(v.string()),
      EncoderPath: v.nullable(v.string()),
      EncoderProtocol: MediaProtocolSchema,
      Formats: v.nullable(v.array(v.string())),
      GenPtsInput: v.boolean(),
      Id: v.nullable(v.string()),
      IgnoreDts: v.boolean(),
      IgnoreIndex: v.boolean(),
      IsInfiniteStream: v.boolean(),
      IsRemote: v.pipe(v.boolean(), v.description('Differentiate internet url vs local network.')),
      IsoType: IsoTypeSchema,
      LiveStreamId: v.nullable(v.string()),
      MediaAttachments: v.nullable(v.array(MediaAttachmentSchema)),
      MediaStreams: v.nullable(v.array(MediaStreamSchema)),
      Name: v.nullable(v.string()),
      OpenToken: v.nullable(v.string()),
      Path: v.nullable(v.string()),
      Protocol: MediaProtocolSchema,
      ReadAtNativeFramerate: v.boolean(),
      RequiredHttpHeaders: v.nullable(v.record(v.string(), v.string())),
      RequiresClosing: v.boolean(),
      RequiresLooping: v.boolean(),
      RequiresOpening: v.boolean(),
      RunTimeTicks: v.nullable(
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
      Size: v.nullable(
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
      SupportsDirectPlay: v.boolean(),
      SupportsDirectStream: v.boolean(),
      SupportsProbing: v.boolean(),
      SupportsTranscoding: v.boolean(),
      Timestamp: TransportStreamTimestampSchema,
      TranscodingContainer: v.nullable(v.string()),
      TranscodingSubProtocol: v.nullable(v.string()),
      TranscodingUrl: v.nullable(v.string()),
      Type: MediaSourceTypeSchema,
      Video3DFormat: Video3DFormatSchema,
      VideoType: VideoTypeSchema,
    }),
  ),
  v.metadata({ ref: 'MediaSourceInfo' }),
)

export type MediaSourceInfo = v.InferOutput<typeof MediaSourceInfoSchema>

export const BaseItemPersonSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Id: v.pipe(v.nullable(v.string()), v.description('Gets or sets the identifier.')),
        ImageBlurHashes: v.pipe(
          v.nullable(
            v.partial(
              v.object({
                Art: v.record(v.string(), v.string()),
                Backdrop: v.record(v.string(), v.string()),
                Banner: v.record(v.string(), v.string()),
                Box: v.record(v.string(), v.string()),
                BoxRear: v.record(v.string(), v.string()),
                Chapter: v.record(v.string(), v.string()),
                Disc: v.record(v.string(), v.string()),
                Logo: v.record(v.string(), v.string()),
                Menu: v.record(v.string(), v.string()),
                Primary: v.record(v.string(), v.string()),
                Profile: v.record(v.string(), v.string()),
                Screenshot: v.record(v.string(), v.string()),
                Thumb: v.record(v.string(), v.string()),
              }),
            ),
          ),
          v.description('Gets or sets the primary image blurhash.'),
        ),
        Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
        PrimaryImageTag: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the primary image tag.'),
        ),
        Role: v.pipe(v.nullable(v.string()), v.description('Gets or sets the role.')),
        Type: v.pipe(v.nullable(v.string()), v.description('Gets or sets the type.')),
      }),
    ),
    v.description('This is used by the api to get information about a Person within a BaseItem.'),
  ),
  v.metadata({ ref: 'BaseItemPerson' }),
)

export type BaseItemPerson = v.InferOutput<typeof BaseItemPersonSchema>

export const PlayAccessSchema = v.pipe(
  v.picklist(['Full', 'None']),
  v.metadata({ ref: 'PlayAccess' }),
)

export type PlayAccess = v.InferOutput<typeof PlayAccessSchema>

export const MediaUrlSchema = v.pipe(
  v.partial(v.strictObject({ Name: v.nullable(v.string()), Url: v.nullable(v.string()) })),
  v.metadata({ ref: 'MediaUrl' }),
)

export type MediaUrl = v.InferOutput<typeof MediaUrlSchema>

export const UserItemDataDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        IsFavorite: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether this instance is favorite.'),
        ),
        ItemId: v.pipe(v.nullable(v.string()), v.description('Gets or sets the item identifier.')),
        Key: v.pipe(v.nullable(v.string()), v.description('Gets or sets the key.')),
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
        Likes: v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Gets or sets a value indicating whether this MediaBrowser.Model.Dto.UserItemDataDto is likes.',
          ),
        ),
        PlayCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the play count.'),
        ),
        PlaybackPositionTicks: v.pipe(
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
        Played: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether this MediaBrowser.Model.Dto.UserItemDataDto is played.',
          ),
        ),
        PlayedPercentage: v.pipe(
          v.nullable(v.number()),
          v.description('Gets or sets the played percentage.'),
        ),
        Rating: v.pipe(v.nullable(v.number()), v.description('Gets or sets the rating.')),
        UnplayedItemCount: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the unplayed item count.'),
        ),
      }),
    ),
    v.description('Class UserItemDataDto.'),
  ),
  v.metadata({ ref: 'UserItemDataDto' }),
)

export type UserItemDataDto = v.InferOutput<typeof UserItemDataDtoSchema>

type BaseItemDtoType = {
  AirDays?: (v.InferOutput<typeof DayOfWeekSchema>[] | null) | undefined
  AirTime?: (string | null) | undefined
  AirsAfterSeasonNumber?: (number | null) | undefined
  AirsBeforeEpisodeNumber?: (number | null) | undefined
  AirsBeforeSeasonNumber?: (number | null) | undefined
  Album?: (string | null) | undefined
  AlbumArtist?: (string | null) | undefined
  AlbumArtists?: (v.InferOutput<typeof NameGuidPairSchema>[] | null) | undefined
  AlbumCount?: (number | null) | undefined
  AlbumId?: (string | null) | undefined
  AlbumPrimaryImageTag?: (string | null) | undefined
  Altitude?: (number | null) | undefined
  Aperture?: (number | null) | undefined
  ArtistCount?: (number | null) | undefined
  ArtistItems?: (v.InferOutput<typeof NameGuidPairSchema>[] | null) | undefined
  Artists?: (string[] | null) | undefined
  AspectRatio?: (string | null) | undefined
  Audio?: v.InferOutput<typeof ProgramAudioSchema> | undefined
  BackdropImageTags?: (string[] | null) | undefined
  CameraMake?: (string | null) | undefined
  CameraModel?: (string | null) | undefined
  CanDelete?: (boolean | null) | undefined
  CanDownload?: (boolean | null) | undefined
  ChannelId?: (string | null) | undefined
  ChannelName?: (string | null) | undefined
  ChannelNumber?: (string | null) | undefined
  ChannelPrimaryImageTag?: (string | null) | undefined
  ChannelType?: v.InferOutput<typeof ChannelTypeSchema> | undefined
  Chapters?: (v.InferOutput<typeof ChapterInfoSchema>[] | null) | undefined
  ChildCount?: (number | null) | undefined
  CollectionType?: (string | null) | undefined
  CommunityRating?: (number | null) | undefined
  CompletionPercentage?: (number | null) | undefined
  Container?: (string | null) | undefined
  CriticRating?: (number | null) | undefined
  CumulativeRunTimeTicks?: (number | null) | undefined
  CurrentProgram?: BaseItemDtoType | undefined
  CustomRating?: (string | null) | undefined
  DateCreated?: (string | null) | undefined
  DateLastMediaAdded?: (string | null) | undefined
  DisplayOrder?: (string | null) | undefined
  DisplayPreferencesId?: (string | null) | undefined
  EnableMediaSourceDisplay?: (boolean | null) | undefined
  EndDate?: (string | null) | undefined
  EpisodeCount?: (number | null) | undefined
  EpisodeTitle?: (string | null) | undefined
  Etag?: (string | null) | undefined
  ExposureTime?: (number | null) | undefined
  ExternalUrls?: (v.InferOutput<typeof ExternalUrlSchema>[] | null) | undefined
  ExtraType?: (string | null) | undefined
  FocalLength?: (number | null) | undefined
  ForcedSortName?: (string | null) | undefined
  GenreItems?: (v.InferOutput<typeof NameGuidPairSchema>[] | null) | undefined
  Genres?: (string[] | null) | undefined
  HasSubtitles?: (boolean | null) | undefined
  Height?: (number | null) | undefined
  Id?: string | undefined
  ImageBlurHashes?:
    | ({
        Art?: { [key: string]: string } | undefined
        Backdrop?: { [key: string]: string } | undefined
        Banner?: { [key: string]: string } | undefined
        Box?: { [key: string]: string } | undefined
        BoxRear?: { [key: string]: string } | undefined
        Chapter?: { [key: string]: string } | undefined
        Disc?: { [key: string]: string } | undefined
        Logo?: { [key: string]: string } | undefined
        Menu?: { [key: string]: string } | undefined
        Primary?: { [key: string]: string } | undefined
        Profile?: { [key: string]: string } | undefined
        Screenshot?: { [key: string]: string } | undefined
        Thumb?: { [key: string]: string } | undefined
      } | null)
    | undefined
  ImageOrientation?: v.InferOutput<typeof ImageOrientationSchema> | undefined
  ImageTags?: ({ [key: string]: string } | null) | undefined
  IndexNumber?: (number | null) | undefined
  IndexNumberEnd?: (number | null) | undefined
  IsFolder?: (boolean | null) | undefined
  IsHD?: (boolean | null) | undefined
  IsKids?: (boolean | null) | undefined
  IsLive?: (boolean | null) | undefined
  IsMovie?: (boolean | null) | undefined
  IsNews?: (boolean | null) | undefined
  IsPlaceHolder?: (boolean | null) | undefined
  IsPremiere?: (boolean | null) | undefined
  IsRepeat?: (boolean | null) | undefined
  IsSeries?: (boolean | null) | undefined
  IsSports?: (boolean | null) | undefined
  IsoSpeedRating?: (number | null) | undefined
  IsoType?: v.InferOutput<typeof IsoTypeSchema> | undefined
  Latitude?: (number | null) | undefined
  LocalTrailerCount?: (number | null) | undefined
  LocationType?: v.InferOutput<typeof LocationTypeSchema> | undefined
  LockData?: (boolean | null) | undefined
  LockedFields?: (v.InferOutput<typeof MetadataFieldSchema>[] | null) | undefined
  Longitude?: (number | null) | undefined
  MediaSourceCount?: (number | null) | undefined
  MediaSources?: (v.InferOutput<typeof MediaSourceInfoSchema>[] | null) | undefined
  MediaStreams?: (v.InferOutput<typeof MediaStreamSchema>[] | null) | undefined
  MediaType?: (string | null) | undefined
  MovieCount?: (number | null) | undefined
  MusicVideoCount?: (number | null) | undefined
  Name?: (string | null) | undefined
  Number?: (string | null) | undefined
  OfficialRating?: (string | null) | undefined
  OriginalTitle?: (string | null) | undefined
  Overview?: (string | null) | undefined
  ParentArtImageTag?: (string | null) | undefined
  ParentArtItemId?: (string | null) | undefined
  ParentBackdropImageTags?: (string[] | null) | undefined
  ParentBackdropItemId?: (string | null) | undefined
  ParentId?: (string | null) | undefined
  ParentIndexNumber?: (number | null) | undefined
  ParentLogoImageTag?: (string | null) | undefined
  ParentLogoItemId?: (string | null) | undefined
  ParentPrimaryImageItemId?: (string | null) | undefined
  ParentPrimaryImageTag?: (string | null) | undefined
  ParentThumbImageTag?: (string | null) | undefined
  ParentThumbItemId?: (string | null) | undefined
  PartCount?: (number | null) | undefined
  Path?: (string | null) | undefined
  People?: (v.InferOutput<typeof BaseItemPersonSchema>[] | null) | undefined
  PlayAccess?: v.InferOutput<typeof PlayAccessSchema> | undefined
  PlaylistItemId?: (string | null) | undefined
  PreferredMetadataCountryCode?: (string | null) | undefined
  PreferredMetadataLanguage?: (string | null) | undefined
  PremiereDate?: (string | null) | undefined
  PrimaryImageAspectRatio?: (number | null) | undefined
  ProductionLocations?: (string[] | null) | undefined
  ProductionYear?: (number | null) | undefined
  ProgramCount?: (number | null) | undefined
  ProgramId?: (string | null) | undefined
  ProviderIds?: ({ [key: string]: string } | null) | undefined
  RecursiveItemCount?: (number | null) | undefined
  RemoteTrailers?: (v.InferOutput<typeof MediaUrlSchema>[] | null) | undefined
  RunTimeTicks?: (number | null) | undefined
  ScreenshotImageTags?: (string[] | null) | undefined
  SeasonId?: (string | null) | undefined
  SeasonName?: (string | null) | undefined
  SeriesCount?: (number | null) | undefined
  SeriesId?: (string | null) | undefined
  SeriesName?: (string | null) | undefined
  SeriesPrimaryImageTag?: (string | null) | undefined
  SeriesStudio?: (string | null) | undefined
  SeriesThumbImageTag?: (string | null) | undefined
  SeriesTimerId?: (string | null) | undefined
  ServerId?: (string | null) | undefined
  ShutterSpeed?: (number | null) | undefined
  Software?: (string | null) | undefined
  SongCount?: (number | null) | undefined
  SortName?: (string | null) | undefined
  SourceType?: (string | null) | undefined
  SpecialFeatureCount?: (number | null) | undefined
  StartDate?: (string | null) | undefined
  Status?: (string | null) | undefined
  Studios?: (v.InferOutput<typeof NameGuidPairSchema>[] | null) | undefined
  SupportsSync?: (boolean | null) | undefined
  Taglines?: (string[] | null) | undefined
  Tags?: (string[] | null) | undefined
  TimerId?: (string | null) | undefined
  TrailerCount?: (number | null) | undefined
  Type?: (string | null) | undefined
  UserData?: v.InferOutput<typeof UserItemDataDtoSchema> | undefined
  Video3DFormat?: v.InferOutput<typeof Video3DFormatSchema> | undefined
  VideoType?: v.InferOutput<typeof VideoTypeSchema> | undefined
  Width?: (number | null) | undefined
}

export const BaseItemDtoSchema: v.GenericSchema<BaseItemDtoType> = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        AirDays: v.pipe(
          v.nullable(v.array(DayOfWeekSchema)),
          v.description('Gets or sets the air days.'),
        ),
        AirTime: v.pipe(v.nullable(v.string()), v.description('Gets or sets the air time.')),
        AirsAfterSeasonNumber: v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        AirsBeforeEpisodeNumber: v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        AirsBeforeSeasonNumber: v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        Album: v.pipe(v.nullable(v.string()), v.description('Gets or sets the album.')),
        AlbumArtist: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the album artist.'),
        ),
        AlbumArtists: v.pipe(
          v.nullable(v.array(NameGuidPairSchema)),
          v.description('Gets or sets the album artists.'),
        ),
        AlbumCount: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the album count.'),
        ),
        AlbumId: v.pipe(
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
        AlbumPrimaryImageTag: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the album image tag.'),
        ),
        Altitude: v.nullable(v.number()),
        Aperture: v.nullable(v.number()),
        ArtistCount: v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        ArtistItems: v.pipe(
          v.nullable(v.array(NameGuidPairSchema)),
          v.description('Gets or sets the artist items.'),
        ),
        Artists: v.pipe(
          v.nullable(v.array(v.string())),
          v.description('Gets or sets the artists.'),
        ),
        AspectRatio: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the aspect ratio.'),
        ),
        Audio: ProgramAudioSchema,
        BackdropImageTags: v.pipe(
          v.nullable(v.array(v.string())),
          v.description('Gets or sets the backdrop image tags.'),
        ),
        CameraMake: v.nullable(v.string()),
        CameraModel: v.nullable(v.string()),
        CanDelete: v.nullable(v.boolean()),
        CanDownload: v.nullable(v.boolean()),
        ChannelId: v.pipe(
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
        ChannelName: v.nullable(v.string()),
        ChannelNumber: v.nullable(v.string()),
        ChannelPrimaryImageTag: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the channel primary image tag.'),
        ),
        ChannelType: ChannelTypeSchema,
        Chapters: v.pipe(
          v.nullable(v.array(ChapterInfoSchema)),
          v.description('Gets or sets the chapters.'),
        ),
        ChildCount: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the child count.'),
        ),
        CollectionType: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the type of the collection.'),
        ),
        CommunityRating: v.pipe(
          v.nullable(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
          ),
          v.description('Gets or sets the community rating.'),
        ),
        CompletionPercentage: v.pipe(
          v.nullable(v.number()),
          v.description('Gets or sets the completion percentage.'),
        ),
        Container: v.nullable(v.string()),
        CriticRating: v.pipe(
          v.nullable(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
          ),
          v.description('Gets or sets the critic rating.'),
        ),
        CumulativeRunTimeTicks: v.pipe(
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
        CurrentProgram: v.lazy(() => BaseItemDtoSchema),
        CustomRating: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the custom rating.'),
        ),
        DateCreated: v.pipe(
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
        DateLastMediaAdded: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        DisplayOrder: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the display order.'),
        ),
        DisplayPreferencesId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the display preferences id.'),
        ),
        EnableMediaSourceDisplay: v.nullable(v.boolean()),
        EndDate: v.pipe(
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
        EpisodeCount: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the episode count.'),
        ),
        EpisodeTitle: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the episode title.'),
        ),
        Etag: v.pipe(v.nullable(v.string()), v.description('Gets or sets the etag.')),
        ExposureTime: v.nullable(v.number()),
        ExternalUrls: v.pipe(
          v.nullable(v.array(ExternalUrlSchema)),
          v.description('Gets or sets the external urls.'),
        ),
        ExtraType: v.nullable(v.string()),
        FocalLength: v.nullable(v.number()),
        ForcedSortName: v.nullable(v.string()),
        GenreItems: v.nullable(v.array(NameGuidPairSchema)),
        Genres: v.pipe(v.nullable(v.array(v.string())), v.description('Gets or sets the genres.')),
        HasSubtitles: v.nullable(v.boolean()),
        Height: v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
        ImageBlurHashes: v.pipe(
          v.nullable(
            v.partial(
              v.object({
                Art: v.record(v.string(), v.string()),
                Backdrop: v.record(v.string(), v.string()),
                Banner: v.record(v.string(), v.string()),
                Box: v.record(v.string(), v.string()),
                BoxRear: v.record(v.string(), v.string()),
                Chapter: v.record(v.string(), v.string()),
                Disc: v.record(v.string(), v.string()),
                Logo: v.record(v.string(), v.string()),
                Menu: v.record(v.string(), v.string()),
                Primary: v.record(v.string(), v.string()),
                Profile: v.record(v.string(), v.string()),
                Screenshot: v.record(v.string(), v.string()),
                Thumb: v.record(v.string(), v.string()),
              }),
            ),
          ),
          v.description(
            'Gets or sets the blurhashes for the image tags.\r\nMaps image type to dictionary mapping image tag to blurhash value.',
          ),
        ),
        ImageOrientation: ImageOrientationSchema,
        ImageTags: v.pipe(
          v.nullable(v.record(v.string(), v.string())),
          v.description('Gets or sets the image tags.'),
        ),
        IndexNumber: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the index number.'),
        ),
        IndexNumberEnd: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the index number end.'),
        ),
        IsFolder: v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets a value indicating whether this instance is folder.'),
        ),
        IsHD: v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets a value indicating whether this instance is HD.'),
        ),
        IsKids: v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets a value indicating whether this instance is kids.'),
        ),
        IsLive: v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets a value indicating whether this instance is live.'),
        ),
        IsMovie: v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets a value indicating whether this instance is movie.'),
        ),
        IsNews: v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets a value indicating whether this instance is news.'),
        ),
        IsPlaceHolder: v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets a value indicating whether this instance is place holder.'),
        ),
        IsPremiere: v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets a value indicating whether this instance is premiere.'),
        ),
        IsRepeat: v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets a value indicating whether this instance is repeat.'),
        ),
        IsSeries: v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets a value indicating whether this instance is series.'),
        ),
        IsSports: v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets a value indicating whether this instance is sports.'),
        ),
        IsoSpeedRating: v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        IsoType: IsoTypeSchema,
        Latitude: v.nullable(v.number()),
        LocalTrailerCount: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the local trailer count.'),
        ),
        LocationType: LocationTypeSchema,
        LockData: v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets a value indicating whether [enable internet providers].'),
        ),
        LockedFields: v.pipe(
          v.nullable(v.array(MetadataFieldSchema)),
          v.description('Gets or sets the locked fields.'),
        ),
        Longitude: v.nullable(v.number()),
        MediaSourceCount: v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        MediaSources: v.pipe(
          v.nullable(v.array(MediaSourceInfoSchema)),
          v.description('Gets or sets the media versions.'),
        ),
        MediaStreams: v.pipe(
          v.nullable(v.array(MediaStreamSchema)),
          v.description('Gets or sets the media streams.'),
        ),
        MediaType: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the type of the media.'),
        ),
        MovieCount: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the movie count.'),
        ),
        MusicVideoCount: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the music video count.'),
        ),
        Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
        Number: v.pipe(v.nullable(v.string()), v.description('Gets or sets the number.')),
        OfficialRating: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the official rating.'),
        ),
        OriginalTitle: v.nullable(v.string()),
        Overview: v.pipe(v.nullable(v.string()), v.description('Gets or sets the overview.')),
        ParentArtImageTag: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the parent art image tag.'),
        ),
        ParentArtItemId: v.pipe(
          v.nullable(v.string()),
          v.description(
            'If the item does not have a art, this will hold the Id of the Parent that has one.',
          ),
        ),
        ParentBackdropImageTags: v.pipe(
          v.nullable(v.array(v.string())),
          v.description('Gets or sets the parent backdrop image tags.'),
        ),
        ParentBackdropItemId: v.pipe(
          v.nullable(v.string()),
          v.description(
            'If the item does not have any backdrops, this will hold the Id of the Parent that has one.',
          ),
        ),
        ParentId: v.pipe(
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
        ParentIndexNumber: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the parent index number.'),
        ),
        ParentLogoImageTag: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the parent logo image tag.'),
        ),
        ParentLogoItemId: v.pipe(
          v.nullable(v.string()),
          v.description(
            'If the item does not have a logo, this will hold the Id of the Parent that has one.',
          ),
        ),
        ParentPrimaryImageItemId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the parent primary image item identifier.'),
        ),
        ParentPrimaryImageTag: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the parent primary image tag.'),
        ),
        ParentThumbImageTag: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the parent thumb image tag.'),
        ),
        ParentThumbItemId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the parent thumb item id.'),
        ),
        PartCount: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the part count.'),
        ),
        Path: v.pipe(v.nullable(v.string()), v.description('Gets or sets the path.')),
        People: v.pipe(
          v.nullable(v.array(BaseItemPersonSchema)),
          v.description('Gets or sets the people.'),
        ),
        PlayAccess: PlayAccessSchema,
        PlaylistItemId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the playlist item identifier.'),
        ),
        PreferredMetadataCountryCode: v.nullable(v.string()),
        PreferredMetadataLanguage: v.nullable(v.string()),
        PremiereDate: v.pipe(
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
        PrimaryImageAspectRatio: v.pipe(
          v.nullable(v.number()),
          v.description('Gets or sets the primary image aspect ratio, after image enhancements.'),
        ),
        ProductionLocations: v.nullable(v.array(v.string())),
        ProductionYear: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the production year.'),
        ),
        ProgramCount: v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        ProgramId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the program identifier.'),
        ),
        ProviderIds: v.pipe(
          v.nullable(v.record(v.string(), v.string())),
          v.description('Gets or sets the provider ids.'),
        ),
        RecursiveItemCount: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the recursive item count.'),
        ),
        RemoteTrailers: v.pipe(
          v.nullable(v.array(MediaUrlSchema)),
          v.description('Gets or sets the trailer urls.'),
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
        ScreenshotImageTags: v.pipe(
          v.nullable(v.array(v.string())),
          v.description('Gets or sets the screenshot image tags.'),
        ),
        SeasonId: v.pipe(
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
        SeasonName: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the name of the season.'),
        ),
        SeriesCount: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the series count.'),
        ),
        SeriesId: v.pipe(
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
        SeriesName: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the name of the series.'),
        ),
        SeriesPrimaryImageTag: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the series primary image tag.'),
        ),
        SeriesStudio: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the series studio.'),
        ),
        SeriesThumbImageTag: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the series thumb image tag.'),
        ),
        SeriesTimerId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the series timer identifier.'),
        ),
        ServerId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the server identifier.'),
        ),
        ShutterSpeed: v.nullable(v.number()),
        Software: v.nullable(v.string()),
        SongCount: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the song count.'),
        ),
        SortName: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the name of the sort.'),
        ),
        SourceType: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the type of the source.'),
        ),
        SpecialFeatureCount: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the special feature count.'),
        ),
        StartDate: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('The start date of the recording, in UTC.'),
        ),
        Status: v.pipe(v.nullable(v.string()), v.description('Gets or sets the status.')),
        Studios: v.pipe(
          v.nullable(v.array(NameGuidPairSchema)),
          v.description('Gets or sets the studios.'),
        ),
        SupportsSync: v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets a value indicating whether [supports synchronize].'),
        ),
        Taglines: v.pipe(
          v.nullable(v.array(v.string())),
          v.description('Gets or sets the taglines.'),
        ),
        Tags: v.pipe(v.nullable(v.array(v.string())), v.description('Gets or sets the tags.')),
        TimerId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the timer identifier.'),
        ),
        TrailerCount: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the trailer count.'),
        ),
        Type: v.pipe(v.nullable(v.string()), v.description('Gets or sets the type.')),
        UserData: UserItemDataDtoSchema,
        Video3DFormat: Video3DFormatSchema,
        VideoType: VideoTypeSchema,
        Width: v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    ),
    v.description(
      'This is strictly used as a data transfer object from the api layer.\r\nThis holds information about a BaseItem in a format that is convenient for the client.',
    ),
  ),
  v.metadata({ ref: 'BaseItemDto' }),
)

export type BaseItemDto = v.InferOutput<typeof BaseItemDtoSchema>

export const ThemeMediaResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Items: v.pipe(
          v.nullable(v.array(BaseItemDtoSchema)),
          v.description('Gets or sets the items.'),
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
        StartIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The index of the first record in Items.'),
        ),
        TotalRecordCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The total number of records available.'),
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
      SoundtrackSongsResult: ThemeMediaResultSchema,
      ThemeSongsResult: ThemeMediaResultSchema,
      ThemeVideosResult: ThemeMediaResultSchema,
    }),
  ),
  v.metadata({ ref: 'AllThemeMediaResult' }),
)

export type AllThemeMediaResult = v.InferOutput<typeof AllThemeMediaResultSchema>

export const ArchitectureSchema = v.pipe(
  v.picklist(['X86', 'X64', 'Arm', 'Arm64', 'Wasm']),
  v.metadata({ ref: 'Architecture' }),
)

export type Architecture = v.InferOutput<typeof ArchitectureSchema>

export const ArtistInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      IndexNumber: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      IsAutomated: v.boolean(),
      MetadataCountryCode: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the metadata country code.'),
      ),
      MetadataLanguage: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the metadata language.'),
      ),
      Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
      ParentIndexNumber: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      Path: v.pipe(v.nullable(v.string()), v.description('Gets or sets the path.')),
      PremiereDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      ProviderIds: v.pipe(
        v.nullable(v.record(v.string(), v.string())),
        v.description('Gets or sets the provider ids.'),
      ),
      SongInfos: v.nullable(v.array(SongInfoSchema)),
      Year: v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description('Gets or sets the year.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ArtistInfo' }),
)

export type ArtistInfo = v.InferOutput<typeof ArtistInfoSchema>

export const ArtistInfoRemoteSearchQuerySchema = v.pipe(
  v.partial(
    v.strictObject({
      IncludeDisabledProviders: v.pipe(
        v.boolean(),
        v.description(
          'Gets or sets a value indicating whether disabled providers should be included.',
        ),
      ),
      ItemId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      SearchInfo: ArtistInfoSchema,
      SearchProviderName: v.pipe(
        v.nullable(v.string()),
        v.description('Will only search within the given provider when set.'),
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
        Password: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the sha1-hashed password.'),
        ),
        Pw: v.pipe(v.nullable(v.string()), v.description('Gets or sets the plain text password.')),
        Username: v.pipe(v.nullable(v.string()), v.description('Gets or sets the username.')),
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
      AccessToken: v.pipe(v.nullable(v.string()), v.description('Gets or sets the access token.')),
      AppName: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the name of the application.'),
      ),
      AppVersion: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the application version.'),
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
      DateLastActivity: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
      DeviceId: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the device identifier.'),
      ),
      DeviceName: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the name of the device.'),
      ),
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
      IsActive: v.pipe(
        v.boolean(),
        v.description('Gets or sets a value indicating whether this instance is active.'),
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
      UserName: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'AuthenticationInfo' }),
)

export type AuthenticationInfo = v.InferOutput<typeof AuthenticationInfoSchema>

export const AuthenticationInfoQueryResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      Items: v.pipe(
        v.nullable(v.array(AuthenticationInfoSchema)),
        v.description('Gets or sets the items.'),
      ),
      StartIndex: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The index of the first record in Items.'),
      ),
      TotalRecordCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of records available.'),
      ),
    }),
  ),
  v.metadata({ ref: 'AuthenticationInfoQueryResult' }),
)

export type AuthenticationInfoQueryResult = v.InferOutput<
  typeof AuthenticationInfoQueryResultSchema
>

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
  ]),
  v.metadata({ ref: 'ProfileConditionValue' }),
)

export type ProfileConditionValue = v.InferOutput<typeof ProfileConditionValueSchema>

export const ProfileConditionSchema = v.pipe(
  v.partial(
    v.strictObject({
      Condition: ProfileConditionTypeSchema,
      IsRequired: v.boolean(),
      Property: ProfileConditionValueSchema,
      Value: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ProfileCondition' }),
)

export type ProfileCondition = v.InferOutput<typeof ProfileConditionSchema>

export const CodecTypeSchema = v.pipe(
  v.picklist(['Video', 'VideoAudio', 'Audio']),
  v.metadata({ ref: 'CodecType' }),
)

export type CodecType = v.InferOutput<typeof CodecTypeSchema>

export const CodecProfileSchema = v.pipe(
  v.partial(
    v.strictObject({
      ApplyConditions: v.nullable(v.array(ProfileConditionSchema)),
      Codec: v.nullable(v.string()),
      Conditions: v.nullable(v.array(ProfileConditionSchema)),
      Container: v.nullable(v.string()),
      Type: CodecTypeSchema,
    }),
  ),
  v.metadata({ ref: 'CodecProfile' }),
)

export type CodecProfile = v.InferOutput<typeof CodecProfileSchema>

export const DlnaProfileTypeSchema = v.pipe(
  v.picklist(['Audio', 'Video', 'Photo']),
  v.metadata({ ref: 'DlnaProfileType' }),
)

export type DlnaProfileType = v.InferOutput<typeof DlnaProfileTypeSchema>

export const ContainerProfileSchema = v.pipe(
  v.partial(
    v.strictObject({
      Conditions: v.nullable(v.array(ProfileConditionSchema)),
      Container: v.nullable(v.string()),
      Type: DlnaProfileTypeSchema,
    }),
  ),
  v.metadata({ ref: 'ContainerProfile' }),
)

export type ContainerProfile = v.InferOutput<typeof ContainerProfileSchema>

export const DirectPlayProfileSchema = v.pipe(
  v.partial(
    v.strictObject({
      AudioCodec: v.nullable(v.string()),
      Container: v.nullable(v.string()),
      Type: DlnaProfileTypeSchema,
      VideoCodec: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'DirectPlayProfile' }),
)

export type DirectPlayProfile = v.InferOutput<typeof DirectPlayProfileSchema>

export const HeaderMatchTypeSchema = v.pipe(
  v.picklist(['Equals', 'Regex', 'Substring']),
  v.metadata({ ref: 'HeaderMatchType' }),
)

export type HeaderMatchType = v.InferOutput<typeof HeaderMatchTypeSchema>

export const HttpHeaderInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      Match: HeaderMatchTypeSchema,
      Name: v.nullable(v.string()),
      Value: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'HttpHeaderInfo' }),
)

export type HttpHeaderInfo = v.InferOutput<typeof HttpHeaderInfoSchema>

export const DeviceIdentificationSchema = v.pipe(
  v.partial(
    v.strictObject({
      FriendlyName: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the name of the friendly.'),
      ),
      Headers: v.pipe(
        v.nullable(v.array(HttpHeaderInfoSchema)),
        v.description('Gets or sets the headers.'),
      ),
      Manufacturer: v.pipe(v.nullable(v.string()), v.description('Gets or sets the manufacturer.')),
      ManufacturerUrl: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the manufacturer URL.'),
      ),
      ModelDescription: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the model description.'),
      ),
      ModelName: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the name of the model.'),
      ),
      ModelNumber: v.pipe(v.nullable(v.string()), v.description('Gets or sets the model number.')),
      ModelUrl: v.pipe(v.nullable(v.string()), v.description('Gets or sets the model URL.')),
      SerialNumber: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the serial number.'),
      ),
    }),
  ),
  v.metadata({ ref: 'DeviceIdentification' }),
)

export type DeviceIdentification = v.InferOutput<typeof DeviceIdentificationSchema>

export const ResponseProfileSchema = v.pipe(
  v.partial(
    v.strictObject({
      AudioCodec: v.nullable(v.string()),
      Conditions: v.nullable(v.array(ProfileConditionSchema)),
      Container: v.nullable(v.string()),
      MimeType: v.nullable(v.string()),
      OrgPn: v.nullable(v.string()),
      Type: DlnaProfileTypeSchema,
      VideoCodec: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ResponseProfile' }),
)

export type ResponseProfile = v.InferOutput<typeof ResponseProfileSchema>

export const SubtitleProfileSchema = v.pipe(
  v.partial(
    v.strictObject({
      Container: v.nullable(v.string()),
      DidlMode: v.nullable(v.string()),
      Format: v.nullable(v.string()),
      Language: v.nullable(v.string()),
      Method: SubtitleDeliveryMethodSchema,
    }),
  ),
  v.metadata({ ref: 'SubtitleProfile' }),
)

export type SubtitleProfile = v.InferOutput<typeof SubtitleProfileSchema>

export const EncodingContextSchema = v.pipe(
  v.picklist(['Streaming', 'Static']),
  v.metadata({ ref: 'EncodingContext' }),
)

export type EncodingContext = v.InferOutput<typeof EncodingContextSchema>

export const TranscodeSeekInfoSchema = v.pipe(
  v.picklist(['Auto', 'Bytes']),
  v.metadata({ ref: 'TranscodeSeekInfo' }),
)

export type TranscodeSeekInfo = v.InferOutput<typeof TranscodeSeekInfoSchema>

export const TranscodingProfileSchema = v.pipe(
  v.partial(
    v.strictObject({
      AudioCodec: v.nullable(v.string()),
      BreakOnNonKeyFrames: v.boolean(),
      Container: v.nullable(v.string()),
      Context: EncodingContextSchema,
      CopyTimestamps: v.boolean(),
      EnableMpegtsM2TsMode: v.boolean(),
      EnableSubtitlesInManifest: v.boolean(),
      EstimateContentLength: v.boolean(),
      MaxAudioChannels: v.nullable(v.string()),
      MinSegments: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      Protocol: v.nullable(v.string()),
      SegmentLength: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      TranscodeSeekInfo: TranscodeSeekInfoSchema,
      Type: DlnaProfileTypeSchema,
      VideoCodec: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'TranscodingProfile' }),
)

export type TranscodingProfile = v.InferOutput<typeof TranscodingProfileSchema>

export const XmlAttributeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Name: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the name of the attribute.'),
        ),
        Value: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the value of the attribute.'),
        ),
      }),
    ),
    v.description('Defines the MediaBrowser.Model.Dlna.XmlAttribute.'),
  ),
  v.metadata({ ref: 'XmlAttribute' }),
)

export type XmlAttribute = v.InferOutput<typeof XmlAttributeSchema>

export const DeviceProfileSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        AlbumArtPn: v.pipe(v.nullable(v.string()), v.description('Gets or sets the AlbumArtPn.')),
        CodecProfiles: v.pipe(
          v.nullable(v.array(CodecProfileSchema)),
          v.description('Gets or sets the CodecProfiles.'),
        ),
        ContainerProfiles: v.pipe(
          v.nullable(v.array(ContainerProfileSchema)),
          v.description('Gets or sets the ContainerProfiles.'),
        ),
        DirectPlayProfiles: v.pipe(
          v.nullable(v.array(DirectPlayProfileSchema)),
          v.description('Gets or sets the direct play profiles.'),
        ),
        EnableAlbumArtInDidl: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether EnableAlbumArtInDidl.'),
        ),
        EnableMSMediaReceiverRegistrar: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether EnableMSMediaReceiverRegistrar.'),
        ),
        EnableSingleAlbumArtLimit: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether EnableSingleAlbumArtLimit.'),
        ),
        EnableSingleSubtitleLimit: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether EnableSingleSubtitleLimit.'),
        ),
        FriendlyName: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the FriendlyName.'),
        ),
        Id: v.pipe(v.nullable(v.string()), v.description('Gets or sets the Id.')),
        Identification: DeviceIdentificationSchema,
        IgnoreTranscodeByteRangeRequests: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether IgnoreTranscodeByteRangeRequests.',
          ),
        ),
        Manufacturer: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the Manufacturer.'),
        ),
        ManufacturerUrl: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the ManufacturerUrl.'),
        ),
        MaxAlbumArtHeight: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the MaxAlbumArtHeight.'),
        ),
        MaxAlbumArtWidth: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the MaxAlbumArtWidth.'),
        ),
        MaxIconHeight: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the MaxIconHeight.'),
        ),
        MaxIconWidth: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the MaxIconWidth.'),
        ),
        MaxStaticBitrate: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the MaxStaticBitrate.'),
        ),
        MaxStaticMusicBitrate: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the MaxStaticMusicBitrate.'),
        ),
        MaxStreamingBitrate: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the MaxStreamingBitrate.'),
        ),
        ModelDescription: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the ModelDescription.'),
        ),
        ModelName: v.pipe(v.nullable(v.string()), v.description('Gets or sets the ModelName.')),
        ModelNumber: v.pipe(v.nullable(v.string()), v.description('Gets or sets the ModelNumber.')),
        ModelUrl: v.pipe(v.nullable(v.string()), v.description('Gets or sets the ModelUrl.')),
        MusicStreamingTranscodingBitrate: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the MusicStreamingTranscodingBitrate.'),
        ),
        Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the Name.')),
        ProtocolInfo: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the ProtocolInfo.'),
        ),
        RequiresPlainFolders: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether RequiresPlainFolders.'),
        ),
        RequiresPlainVideoItems: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether RequiresPlainVideoItems.'),
        ),
        ResponseProfiles: v.pipe(
          v.nullable(v.array(ResponseProfileSchema)),
          v.description('Gets or sets the ResponseProfiles.'),
        ),
        SerialNumber: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the SerialNumber.'),
        ),
        SonyAggregationFlags: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Gets or sets the content of the aggregationFlags element in the urn:schemas-sonycom:av namespace.',
          ),
        ),
        SubtitleProfiles: v.pipe(
          v.nullable(v.array(SubtitleProfileSchema)),
          v.description('Gets or sets the SubtitleProfiles.'),
        ),
        SupportedMediaTypes: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the SupportedMediaTypes.'),
        ),
        TimelineOffsetSeconds: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the TimelineOffsetSeconds.'),
        ),
        TranscodingProfiles: v.pipe(
          v.nullable(v.array(TranscodingProfileSchema)),
          v.description('Gets or sets the transcoding profiles.'),
        ),
        UserId: v.pipe(v.nullable(v.string()), v.description('Gets or sets the UserId.')),
        XmlRootAttributes: v.pipe(
          v.nullable(v.array(XmlAttributeSchema)),
          v.description('Gets or sets the XmlRootAttributes.'),
        ),
      }),
    ),
    v.description('Defines the MediaBrowser.Model.Dlna.DeviceProfile.'),
  ),
  v.metadata({ ref: 'DeviceProfile' }),
)

export type DeviceProfile = v.InferOutput<typeof DeviceProfileSchema>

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
    ]),
    v.description('This exists simply to identify a set of known commands.'),
  ),
  v.metadata({ ref: 'GeneralCommandType' }),
)

export type GeneralCommandType = v.InferOutput<typeof GeneralCommandTypeSchema>

export const ClientCapabilitiesSchema = v.pipe(
  v.partial(
    v.strictObject({
      AppStoreUrl: v.nullable(v.string()),
      DeviceProfile: DeviceProfileSchema,
      IconUrl: v.nullable(v.string()),
      MessageCallbackUrl: v.nullable(v.string()),
      PlayableMediaTypes: v.nullable(v.array(v.string())),
      SupportedCommands: v.nullable(v.array(GeneralCommandTypeSchema)),
      SupportsContentUploading: v.boolean(),
      SupportsMediaControl: v.boolean(),
      SupportsPersistentIdentifier: v.boolean(),
      SupportsSync: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'ClientCapabilities' }),
)

export type ClientCapabilities = v.InferOutput<typeof ClientCapabilitiesSchema>

export const BaseItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Container: v.nullable(v.string()),
        DateLastSaved: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        ExtraIds: v.nullable(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        Height: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        IsHD: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
        IsShortcut: v.boolean(),
        RemoteTrailers: v.pipe(
          v.nullable(v.array(MediaUrlSchema)),
          v.description('Gets or sets the remote trailers.'),
        ),
        ShortcutPath: v.nullable(v.string()),
        Size: v.nullable(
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
        SupportsExternalTransfer: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
        Width: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    ),
    v.description('Class BaseItem.'),
  ),
  v.metadata({ ref: 'BaseItem' }),
)

export type BaseItem = v.InferOutput<typeof BaseItemSchema>

export const QueueItemSchema = v.pipe(
  v.partial(
    v.strictObject({
      Id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      PlaylistItemId: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'QueueItem' }),
)

export type QueueItem = v.InferOutput<typeof QueueItemSchema>

export const PlayMethodSchema = v.pipe(
  v.picklist(['Transcode', 'DirectStream', 'DirectPlay']),
  v.metadata({ ref: 'PlayMethod' }),
)

export type PlayMethod = v.InferOutput<typeof PlayMethodSchema>

export const RepeatModeSchema = v.pipe(
  v.picklist(['RepeatNone', 'RepeatAll', 'RepeatOne']),
  v.metadata({ ref: 'RepeatMode' }),
)

export type RepeatMode = v.InferOutput<typeof RepeatModeSchema>

export const PlayerStateInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      AudioStreamIndex: v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description('Gets or sets the index of the now playing audio stream.'),
      ),
      CanSeek: v.pipe(
        v.boolean(),
        v.description('Gets or sets a value indicating whether this instance can seek.'),
      ),
      IsMuted: v.pipe(
        v.boolean(),
        v.description('Gets or sets a value indicating whether this instance is muted.'),
      ),
      IsPaused: v.pipe(
        v.boolean(),
        v.description('Gets or sets a value indicating whether this instance is paused.'),
      ),
      MediaSourceId: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the now playing media version identifier.'),
      ),
      PlayMethod: PlayMethodSchema,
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
      RepeatMode: RepeatModeSchema,
      SubtitleStreamIndex: v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description('Gets or sets the index of the now playing subtitle stream.'),
      ),
      VolumeLevel: v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description('Gets or sets the volume level.'),
      ),
    }),
  ),
  v.metadata({ ref: 'PlayerStateInfo' }),
)

export type PlayerStateInfo = v.InferOutput<typeof PlayerStateInfoSchema>

export const TranscodeReasonSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'TranscodeReason' }),
)

export type TranscodeReason = v.InferOutput<typeof TranscodeReasonSchema>

export const TranscodingInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      AudioChannels: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      AudioCodec: v.nullable(v.string()),
      Bitrate: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      CompletionPercentage: v.nullable(v.number()),
      Container: v.nullable(v.string()),
      Framerate: v.nullable(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      Height: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      IsAudioDirect: v.boolean(),
      IsVideoDirect: v.boolean(),
      TranscodeReasons: v.nullable(v.array(TranscodeReasonSchema)),
      VideoCodec: v.nullable(v.string()),
      Width: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    }),
  ),
  v.metadata({ ref: 'TranscodingInfo' }),
)

export type TranscodingInfo = v.InferOutput<typeof TranscodingInfoSchema>

export const SessionInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        AdditionalUsers: v.nullable(v.array(SessionUserInfoSchema)),
        ApplicationVersion: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the application version.'),
        ),
        Capabilities: ClientCapabilitiesSchema,
        Client: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the type of the client.'),
        ),
        DeviceId: v.pipe(v.nullable(v.string()), v.description('Gets or sets the device id.')),
        DeviceName: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the name of the device.'),
        ),
        DeviceType: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the type of the device.'),
        ),
        FullNowPlayingItem: BaseItemSchema,
        HasCustomDeviceName: v.boolean(),
        Id: v.pipe(v.nullable(v.string()), v.description('Gets or sets the id.')),
        IsActive: v.pipe(
          v.boolean(),
          v.description('Gets a value indicating whether this instance is active.'),
          v.metadata({ readOnly: true }),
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
        NowPlayingItem: BaseItemDtoSchema,
        NowPlayingQueue: v.nullable(v.array(QueueItemSchema)),
        NowViewingItem: BaseItemDtoSchema,
        PlayState: PlayerStateInfoSchema,
        PlayableMediaTypes: v.pipe(
          v.nullable(v.array(v.string())),
          v.description('Gets or sets the playable media types.'),
          v.metadata({ readOnly: true }),
        ),
        PlaylistItemId: v.nullable(v.string()),
        RemoteEndPoint: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the remote end point.'),
        ),
        ServerId: v.nullable(v.string()),
        SupportedCommands: v.pipe(
          v.nullable(v.array(GeneralCommandTypeSchema)),
          v.description('Gets or sets the supported commands.'),
          v.metadata({ readOnly: true }),
        ),
        SupportsMediaControl: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
        SupportsRemoteControl: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
        TranscodingInfo: TranscodingInfoSchema,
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
        UserPrimaryImageTag: v.nullable(v.string()),
      }),
    ),
    v.description('Class SessionInfo.'),
  ),
  v.metadata({ ref: 'SessionInfo' }),
)

export type SessionInfo = v.InferOutput<typeof SessionInfoSchema>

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
        DisplayCollectionsView: v.boolean(),
        DisplayMissingEpisodes: v.boolean(),
        EnableLocalPassword: v.boolean(),
        EnableNextEpisodeAutoPlay: v.boolean(),
        GroupedFolders: v.nullable(v.array(v.string())),
        HidePlayedInLatest: v.boolean(),
        LatestItemsExcludes: v.nullable(v.array(v.string())),
        MyMediaExcludes: v.nullable(v.array(v.string())),
        OrderedViews: v.nullable(v.array(v.string())),
        PlayDefaultAudioTrack: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether [play default audio track].'),
        ),
        RememberAudioSelections: v.boolean(),
        RememberSubtitleSelections: v.boolean(),
        SubtitleLanguagePreference: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the subtitle language preference.'),
        ),
        SubtitleMode: SubtitlePlaybackModeSchema,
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
  v.partial(
    v.strictObject({
      AccessSchedules: v.nullable(v.array(AccessScheduleSchema)),
      AuthenticationProviderId: v.nullable(v.string()),
      BlockUnratedItems: v.nullable(v.array(UnratedItemSchema)),
      BlockedChannels: v.nullable(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      BlockedMediaFolders: v.nullable(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      BlockedTags: v.nullable(v.array(v.string())),
      EnableAllChannels: v.boolean(),
      EnableAllDevices: v.boolean(),
      EnableAllFolders: v.boolean(),
      EnableAudioPlaybackTranscoding: v.boolean(),
      EnableContentDeletion: v.boolean(),
      EnableContentDeletionFromFolders: v.nullable(v.array(v.string())),
      EnableContentDownloading: v.boolean(),
      EnableLiveTvAccess: v.boolean(),
      EnableLiveTvManagement: v.boolean(),
      EnableMediaConversion: v.boolean(),
      EnableMediaPlayback: v.boolean(),
      EnablePlaybackRemuxing: v.boolean(),
      EnablePublicSharing: v.boolean(),
      EnableRemoteAccess: v.boolean(),
      EnableRemoteControlOfOtherUsers: v.boolean(),
      EnableSharedDeviceControl: v.boolean(),
      EnableSyncTranscoding: v.pipe(
        v.boolean(),
        v.description('Gets or sets a value indicating whether [enable synchronize].'),
      ),
      EnableUserPreferenceAccess: v.boolean(),
      EnableVideoPlaybackTranscoding: v.boolean(),
      EnabledChannels: v.nullable(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      EnabledDevices: v.nullable(v.array(v.string())),
      EnabledFolders: v.nullable(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      ForceRemoteSourceTranscoding: v.boolean(),
      InvalidLoginAttemptCount: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      IsAdministrator: v.pipe(
        v.boolean(),
        v.description('Gets or sets a value indicating whether this instance is administrator.'),
      ),
      IsDisabled: v.pipe(
        v.boolean(),
        v.description('Gets or sets a value indicating whether this instance is disabled.'),
      ),
      IsHidden: v.pipe(
        v.boolean(),
        v.description('Gets or sets a value indicating whether this instance is hidden.'),
      ),
      LoginAttemptsBeforeLockout: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      MaxActiveSessions: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      MaxParentalRating: v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description('Gets or sets the max parental rating.'),
      ),
      PasswordResetProviderId: v.nullable(v.string()),
      RemoteClientBitrateLimit: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      SyncPlayAccess: SyncPlayUserAccessTypeSchema,
    }),
  ),
  v.metadata({ ref: 'UserPolicy' }),
)

export type UserPolicy = v.InferOutput<typeof UserPolicySchema>

export const UserDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Configuration: UserConfigurationSchema,
        EnableAutoLogin: v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets whether async login is enabled or not.'),
        ),
        HasConfiguredEasyPassword: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether this instance has configured easy password.',
          ),
        ),
        HasConfiguredPassword: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether this instance has configured password.',
          ),
        ),
        HasPassword: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether this instance has password.'),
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
        Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
        Policy: UserPolicySchema,
        PrimaryImageAspectRatio: v.pipe(
          v.nullable(v.number()),
          v.description('Gets or sets the primary image aspect ratio.'),
        ),
        PrimaryImageTag: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the primary image tag.'),
        ),
        ServerId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the server identifier.'),
        ),
        ServerName: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Gets or sets the name of the server.\r\nThis is not used by the server and is for client-side usage only.',
          ),
        ),
      }),
    ),
    v.description('Class UserDto.'),
  ),
  v.metadata({ ref: 'UserDto' }),
)

export type UserDto = v.InferOutput<typeof UserDtoSchema>

export const AuthenticationResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      AccessToken: v.nullable(v.string()),
      ServerId: v.nullable(v.string()),
      SessionInfo: SessionInfoSchema,
      User: UserDtoSchema,
    }),
  ),
  v.metadata({ ref: 'AuthenticationResult' }),
)

export type AuthenticationResult = v.InferOutput<typeof AuthenticationResultSchema>

export const BaseItemDtoQueryResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      Items: v.pipe(
        v.nullable(v.array(BaseItemDtoSchema)),
        v.description('Gets or sets the items.'),
      ),
      StartIndex: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The index of the first record in Items.'),
      ),
      TotalRecordCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of records available.'),
      ),
    }),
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
  v.partial(
    v.strictObject({
      IndexNumber: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      IsAutomated: v.boolean(),
      MetadataCountryCode: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the metadata country code.'),
      ),
      MetadataLanguage: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the metadata language.'),
      ),
      Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
      ParentIndexNumber: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      Path: v.pipe(v.nullable(v.string()), v.description('Gets or sets the path.')),
      PremiereDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      ProviderIds: v.pipe(
        v.nullable(v.record(v.string(), v.string())),
        v.description('Gets or sets the provider ids.'),
      ),
      SeriesName: v.nullable(v.string()),
      Year: v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description('Gets or sets the year.'),
      ),
    }),
  ),
  v.metadata({ ref: 'BookInfo' }),
)

export type BookInfo = v.InferOutput<typeof BookInfoSchema>

export const BookInfoRemoteSearchQuerySchema = v.pipe(
  v.partial(
    v.strictObject({
      IncludeDisabledProviders: v.pipe(
        v.boolean(),
        v.description(
          'Gets or sets a value indicating whether disabled providers should be included.',
        ),
      ),
      ItemId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      SearchInfo: BookInfoSchema,
      SearchProviderName: v.pipe(
        v.nullable(v.string()),
        v.description('Will only search within the given provider when set.'),
      ),
    }),
  ),
  v.metadata({ ref: 'BookInfoRemoteSearchQuery' }),
)

export type BookInfoRemoteSearchQuery = v.InferOutput<typeof BookInfoRemoteSearchQuerySchema>

export const BoxSetInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      IndexNumber: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      IsAutomated: v.boolean(),
      MetadataCountryCode: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the metadata country code.'),
      ),
      MetadataLanguage: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the metadata language.'),
      ),
      Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
      ParentIndexNumber: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      Path: v.pipe(v.nullable(v.string()), v.description('Gets or sets the path.')),
      PremiereDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      ProviderIds: v.pipe(
        v.nullable(v.record(v.string(), v.string())),
        v.description('Gets or sets the provider ids.'),
      ),
      Year: v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description('Gets or sets the year.'),
      ),
    }),
  ),
  v.metadata({ ref: 'BoxSetInfo' }),
)

export type BoxSetInfo = v.InferOutput<typeof BoxSetInfoSchema>

export const BoxSetInfoRemoteSearchQuerySchema = v.pipe(
  v.partial(
    v.strictObject({
      IncludeDisabledProviders: v.pipe(
        v.boolean(),
        v.description(
          'Gets or sets a value indicating whether disabled providers should be included.',
        ),
      ),
      ItemId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      SearchInfo: BoxSetInfoSchema,
      SearchProviderName: v.pipe(
        v.nullable(v.string()),
        v.description('Will only search within the given provider when set.'),
      ),
    }),
  ),
  v.metadata({ ref: 'BoxSetInfoRemoteSearchQuery' }),
)

export type BoxSetInfoRemoteSearchQuery = v.InferOutput<typeof BoxSetInfoRemoteSearchQuerySchema>

export const BrandingOptionsSchema = v.pipe(
  v.partial(
    v.strictObject({
      CustomCss: v.pipe(v.nullable(v.string()), v.description('Gets or sets the custom CSS.')),
      LoginDisclaimer: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the login disclaimer.'),
      ),
    }),
  ),
  v.metadata({ ref: 'BrandingOptions' }),
)

export type BrandingOptions = v.InferOutput<typeof BrandingOptionsSchema>

export const BufferRequestDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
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
        When: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Gets or sets when the request has been made by the client.'),
        ),
      }),
    ),
    v.description('Class BufferRequestDto.'),
  ),
  v.metadata({ ref: 'BufferRequestDto' }),
)

export type BufferRequestDto = v.InferOutput<typeof BufferRequestDtoSchema>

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

export const ChannelMediaTypeSchema = v.pipe(
  v.picklist(['Audio', 'Video', 'Photo']),
  v.metadata({ ref: 'ChannelMediaType' }),
)

export type ChannelMediaType = v.InferOutput<typeof ChannelMediaTypeSchema>

export const ChannelFeaturesSchema = v.pipe(
  v.partial(
    v.strictObject({
      AutoRefreshLevels: v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description('Gets or sets the automatic refresh levels.'),
      ),
      CanFilter: v.pipe(
        v.boolean(),
        v.description('Gets or sets a value indicating whether this instance can filter.'),
      ),
      CanSearch: v.pipe(
        v.boolean(),
        v.description('Gets or sets a value indicating whether this instance can search.'),
      ),
      ContentTypes: v.pipe(
        v.nullable(v.array(ChannelMediaContentTypeSchema)),
        v.description('Gets or sets the content types.'),
      ),
      DefaultSortFields: v.pipe(
        v.nullable(v.array(ChannelItemSortFieldSchema)),
        v.description('Gets or sets the default sort orders.'),
      ),
      Id: v.pipe(v.nullable(v.string()), v.description('Gets or sets the identifier.')),
      MaxPageSize: v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description(
          'Represents the maximum number of records the channel allows retrieving at a time.',
        ),
      ),
      MediaTypes: v.pipe(
        v.nullable(v.array(ChannelMediaTypeSchema)),
        v.description('Gets or sets the media types.'),
      ),
      Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
      SupportsContentDownloading: v.pipe(
        v.boolean(),
        v.description('Gets or sets a value indicating whether [supports content downloading].'),
      ),
      SupportsLatestMedia: v.pipe(
        v.boolean(),
        v.description('Gets or sets a value indicating whether [supports latest media].'),
      ),
      SupportsSortOrderToggle: v.pipe(
        v.boolean(),
        v.description('Indicates if a sort ascending/descending toggle is supported or not.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ChannelFeatures' }),
)

export type ChannelFeatures = v.InferOutput<typeof ChannelFeaturesSchema>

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

export const NameIdPairSchema = v.pipe(
  v.partial(
    v.strictObject({
      Id: v.pipe(v.nullable(v.string()), v.description('Gets or sets the identifier.')),
      Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
    }),
  ),
  v.metadata({ ref: 'NameIdPair' }),
)

export type NameIdPair = v.InferOutput<typeof NameIdPairSchema>

export const TunerChannelMappingSchema = v.pipe(
  v.partial(
    v.strictObject({
      Id: v.nullable(v.string()),
      Name: v.nullable(v.string()),
      ProviderChannelId: v.nullable(v.string()),
      ProviderChannelName: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'TunerChannelMapping' }),
)

export type TunerChannelMapping = v.InferOutput<typeof TunerChannelMappingSchema>

export const ChannelMappingOptionsDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Mappings: v.pipe(
          v.nullable(v.array(NameValuePairSchema)),
          v.description('Gets or sets list of mappings.'),
        ),
        ProviderChannels: v.pipe(
          v.nullable(v.array(NameIdPairSchema)),
          v.description('Gets or sets list of provider channels.'),
        ),
        ProviderName: v.pipe(v.nullable(v.string()), v.description('Gets or sets provider name.')),
        TunerChannels: v.pipe(
          v.nullable(v.array(TunerChannelMappingSchema)),
          v.description('Gets or sets list of tuner channels.'),
        ),
      }),
    ),
    v.description('Channel mapping options dto.'),
  ),
  v.metadata({ ref: 'ChannelMappingOptionsDto' }),
)

export type ChannelMappingOptionsDto = v.InferOutput<typeof ChannelMappingOptionsDtoSchema>

export const ClientCapabilitiesDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        AppStoreUrl: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the app store url.'),
        ),
        DeviceProfile: DeviceProfileSchema,
        IconUrl: v.pipe(v.nullable(v.string()), v.description('Gets or sets the icon url.')),
        MessageCallbackUrl: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the message callback url.'),
        ),
        PlayableMediaTypes: v.pipe(
          v.nullable(v.array(v.string())),
          v.description('Gets or sets the list of playable media types.'),
        ),
        SupportedCommands: v.pipe(
          v.nullable(v.array(GeneralCommandTypeSchema)),
          v.description('Gets or sets the list of supported commands.'),
        ),
        SupportsContentUploading: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether session supports content uploading.',
          ),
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
        SupportsSync: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether session supports sync.'),
        ),
      }),
    ),
    v.description('Client capabilities dto.'),
  ),
  v.metadata({ ref: 'ClientCapabilitiesDto' }),
)

export type ClientCapabilitiesDto = v.InferOutput<typeof ClientCapabilitiesDtoSchema>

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

export const ConfigurationPageTypeSchema = v.pipe(
  v.pipe(v.picklist(['PluginConfiguration', 'None']), v.description('Enum ConfigurationPageType.')),
  v.metadata({ ref: 'ConfigurationPageType' }),
)

export type ConfigurationPageType = v.InferOutput<typeof ConfigurationPageTypeSchema>

export const ConfigurationPageInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        ConfigurationPageType: ConfigurationPageTypeSchema,
        DisplayName: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the display name.'),
        ),
        EnableInMainMenu: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether the configurations page is enabled in the main menu.',
          ),
        ),
        MenuIcon: v.pipe(v.nullable(v.string()), v.description('Gets or sets the menu icon.')),
        MenuSection: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the menu section.'),
        ),
        Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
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

export const ControlResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      Headers: v.pipe(v.nullable(v.record(v.string(), v.string())), v.metadata({ readOnly: true })),
      IsSuccessful: v.boolean(),
      Xml: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ControlResponse' }),
)

export type ControlResponse = v.InferOutput<typeof ControlResponseSchema>

export const CountryInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        DisplayName: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the display name.'),
        ),
        Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
        ThreeLetterISORegionName: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the name of the three letter ISO region.'),
        ),
        TwoLetterISORegionName: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the name of the two letter ISO region.'),
        ),
      }),
    ),
    v.description('Class CountryInfo.'),
  ),
  v.metadata({ ref: 'CountryInfo' }),
)

export type CountryInfo = v.InferOutput<typeof CountryInfoSchema>

export const CreatePlaylistDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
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
          v.description('Gets or sets item ids to add to the playlist.'),
        ),
        MediaType: v.pipe(v.nullable(v.string()), v.description('Gets or sets the media type.')),
        Name: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the name of the new playlist.'),
        ),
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
      }),
    ),
    v.description('Create new playlist dto.'),
  ),
  v.metadata({ ref: 'CreatePlaylistDto' }),
)

export type CreatePlaylistDto = v.InferOutput<typeof CreatePlaylistDtoSchema>

export const CreateUserByNameSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the username.')),
        Password: v.pipe(v.nullable(v.string()), v.description('Gets or sets the password.')),
      }),
    ),
    v.description('The create user by name request body.'),
  ),
  v.metadata({ ref: 'CreateUserByName' }),
)

export type CreateUserByName = v.InferOutput<typeof CreateUserByNameSchema>

export const CultureDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        DisplayName: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the display name.'),
        ),
        Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
        ThreeLetterISOLanguageName: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the name of the three letter ISO language.'),
          v.metadata({ readOnly: true }),
        ),
        ThreeLetterISOLanguageNames: v.nullable(v.array(v.string())),
        TwoLetterISOLanguageName: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the name of the two letter ISO language.'),
        ),
      }),
    ),
    v.description('Class CultureDto.'),
  ),
  v.metadata({ ref: 'CultureDto' }),
)

export type CultureDto = v.InferOutput<typeof CultureDtoSchema>

export const DayPatternSchema = v.pipe(
  v.picklist(['Daily', 'Weekdays', 'Weekends']),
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

export const DeviceInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      AppName: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the name of the application.'),
      ),
      AppVersion: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the application version.'),
      ),
      Capabilities: ClientCapabilitiesSchema,
      DateLastActivity: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Gets or sets the date last modified.'),
      ),
      IconUrl: v.nullable(v.string()),
      Id: v.pipe(v.nullable(v.string()), v.description('Gets or sets the identifier.')),
      LastUserId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Gets or sets the last user identifier.'),
      ),
      LastUserName: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the last name of the user.'),
      ),
      Name: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'DeviceInfo' }),
)

export type DeviceInfo = v.InferOutput<typeof DeviceInfoSchema>

export const DeviceInfoQueryResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      Items: v.pipe(
        v.nullable(v.array(DeviceInfoSchema)),
        v.description('Gets or sets the items.'),
      ),
      StartIndex: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The index of the first record in Items.'),
      ),
      TotalRecordCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of records available.'),
      ),
    }),
  ),
  v.metadata({ ref: 'DeviceInfoQueryResult' }),
)

export type DeviceInfoQueryResult = v.InferOutput<typeof DeviceInfoQueryResultSchema>

export const DeviceOptionsSchema = v.pipe(
  v.partial(v.strictObject({ CustomName: v.nullable(v.string()) })),
  v.metadata({ ref: 'DeviceOptions' }),
)

export type DeviceOptions = v.InferOutput<typeof DeviceOptionsSchema>

export const DeviceProfileTypeSchema = v.pipe(
  v.picklist(['System', 'User']),
  v.metadata({ ref: 'DeviceProfileType' }),
)

export type DeviceProfileType = v.InferOutput<typeof DeviceProfileTypeSchema>

export const DeviceProfileInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      Id: v.pipe(v.nullable(v.string()), v.description('Gets or sets the identifier.')),
      Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
      Type: DeviceProfileTypeSchema,
    }),
  ),
  v.metadata({ ref: 'DeviceProfileInfo' }),
)

export type DeviceProfileInfo = v.InferOutput<typeof DeviceProfileInfoSchema>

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
        Client: v.pipe(v.nullable(v.string()), v.description('Gets or sets the client.')),
        CustomPrefs: v.pipe(
          v.nullable(v.record(v.string(), v.string())),
          v.description('Gets or sets the custom prefs.'),
        ),
        Id: v.pipe(v.nullable(v.string()), v.description('Gets or sets the user id.')),
        IndexBy: v.pipe(v.nullable(v.string()), v.description('Gets or sets the index by.')),
        PrimaryImageHeight: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the height of the primary image.'),
        ),
        PrimaryImageWidth: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the width of the primary image.'),
        ),
        RememberIndexing: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether [remember indexing].'),
        ),
        RememberSorting: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether [remember sorting].'),
        ),
        ScrollDirection: ScrollDirectionSchema,
        ShowBackdrop: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether to show backdrops on this item.'),
        ),
        ShowSidebar: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether [show sidebar].'),
        ),
        SortBy: v.pipe(v.nullable(v.string()), v.description('Gets or sets the sort by.')),
        SortOrder: SortOrderSchema,
        ViewType: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the type of the view.'),
        ),
      }),
    ),
    v.description(
      'Defines the display preferences for any item that supports them (usually Folders).',
    ),
  ),
  v.metadata({ ref: 'DisplayPreferencesDto' }),
)

export type DisplayPreferencesDto = v.InferOutput<typeof DisplayPreferencesDtoSchema>

export const EndPointInfoSchema = v.pipe(
  v.partial(v.strictObject({ IsInNetwork: v.boolean(), IsLocal: v.boolean() })),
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
        Key: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Gets or sets the unique key for this id. This key should be unique across all providers.',
          ),
        ),
        Name: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Gets or sets the display name of the external id provider (IE: IMDB, MusicBrainz, etc).',
          ),
        ),
        Type: ExternalIdMediaTypeSchema,
        UrlFormatString: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the URL format string.'),
        ),
      }),
    ),
    v.description('Represents the external id information for serialization to the client.'),
  ),
  v.metadata({ ref: 'ExternalIdInfo' }),
)

export type ExternalIdInfo = v.InferOutput<typeof ExternalIdInfoSchema>

export const FFmpegLocationSchema = v.pipe(
  v.pipe(
    v.picklist(['NotFound', 'SetByArgument', 'Custom', 'System']),
    v.description('Enum describing the location of the FFmpeg tool.'),
  ),
  v.metadata({ ref: 'FFmpegLocation' }),
)

export type FFmpegLocation = v.InferOutput<typeof FFmpegLocationSchema>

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
        Name: v.pipe(
          v.nullable(v.string()),
          v.description('Gets the name.'),
          v.metadata({ readOnly: true }),
        ),
        Path: v.pipe(
          v.nullable(v.string()),
          v.description('Gets the path.'),
          v.metadata({ readOnly: true }),
        ),
        Type: FileSystemEntryTypeSchema,
      }),
    ),
    v.description('Class FileSystemEntryInfo.'),
  ),
  v.metadata({ ref: 'FileSystemEntryInfo' }),
)

export type FileSystemEntryInfo = v.InferOutput<typeof FileSystemEntryInfoSchema>

export const FontFileSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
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
      }),
    ),
    v.description('Class FontFile.'),
  ),
  v.metadata({ ref: 'FontFile' }),
)

export type FontFile = v.InferOutput<typeof FontFileSchema>

export const ForgotPasswordActionSchema = v.pipe(
  v.picklist(['ContactAdmin', 'PinCode', 'InNetworkRequired']),
  v.metadata({ ref: 'ForgotPasswordAction' }),
)

export type ForgotPasswordAction = v.InferOutput<typeof ForgotPasswordActionSchema>

export const ForgotPasswordDtoSchema = v.pipe(
  v.pipe(
    v.strictObject({
      EnteredUsername: v.pipe(
        v.string(),
        v.description('Gets or sets the entered username to have its password reset.'),
      ),
    }),
    v.description('Forgot Password request body DTO.'),
  ),
  v.metadata({ ref: 'ForgotPasswordDto' }),
)

export type ForgotPasswordDto = v.InferOutput<typeof ForgotPasswordDtoSchema>

export const ForgotPasswordResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      Action: ForgotPasswordActionSchema,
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
      PinFile: v.pipe(v.nullable(v.string()), v.description('Gets or sets the pin file.')),
    }),
  ),
  v.metadata({ ref: 'ForgotPasswordResult' }),
)

export type ForgotPasswordResult = v.InferOutput<typeof ForgotPasswordResultSchema>

export const GeneralCommandSchema = v.pipe(
  v.partial(
    v.strictObject({
      Arguments: v.nullable(v.record(v.string(), v.string())),
      ControllingUserId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      Name: GeneralCommandTypeSchema,
    }),
  ),
  v.metadata({ ref: 'GeneralCommand' }),
)

export type GeneralCommand = v.InferOutput<typeof GeneralCommandSchema>

export const ItemFieldsSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('Used to control the data that gets attached to DtoBaseItems.'),
  ),
  v.metadata({ ref: 'ItemFields' }),
)

export type ItemFields = v.InferOutput<typeof ItemFieldsSchema>

export const GetProgramsDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        ChannelIds: v.pipe(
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
        EnableImageTypes: v.pipe(
          v.nullable(v.array(ImageTypeSchema)),
          v.description('Gets or sets the image types to include in the output.\r\nOptional.'),
        ),
        EnableImages: v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets include image information in output.\r\nOptional.'),
        ),
        EnableTotalRecordCount: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether retrieve total record count.'),
        ),
        EnableUserData: v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets include user data.\r\nOptional.'),
        ),
        Fields: v.pipe(
          v.nullable(v.array(ItemFieldsSchema)),
          v.description(
            'Gets or sets specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines.\r\nOptional.',
          ),
        ),
        GenreIds: v.pipe(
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
        Genres: v.pipe(
          v.nullable(v.array(v.string())),
          v.description('Gets or sets the genres to return guide information for.'),
        ),
        HasAired: v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Gets or sets filter by programs that have completed airing, or not.\r\nOptional.',
          ),
        ),
        ImageTypeLimit: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description(
            'Gets or sets the max number of images to return, per image type.\r\nOptional.',
          ),
        ),
        IsAiring: v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Gets or sets filter by programs that are currently airing, or not.\r\nOptional.',
          ),
        ),
        IsKids: v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets filter for kids.\r\nOptional.'),
        ),
        IsMovie: v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets filter for movies.\r\nOptional.'),
        ),
        IsNews: v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets filter for news.\r\nOptional.'),
        ),
        IsSeries: v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets filter for series.\r\nOptional.'),
        ),
        IsSports: v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets filter for sports.\r\nOptional.'),
        ),
        LibrarySeriesId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets filter by library series id.\r\nOptional.'),
        ),
        Limit: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the maximum number of records to return.\r\nOptional.'),
        ),
        MaxEndDate: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('Gets or sets the maximum premiere end date.\r\nOptional.'),
        ),
        MaxStartDate: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('Gets or sets the maximum premiere start date.\r\nOptional.'),
        ),
        MinEndDate: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('Gets or sets the minimum premiere end date.\r\nOptional.'),
        ),
        MinStartDate: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('Gets or sets the minimum premiere start date.\r\nOptional.'),
        ),
        SeriesTimerId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets filter by series timer id.\r\nOptional.'),
        ),
        SortBy: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Gets or sets specify one or more sort orders, comma delimited. Options: Name, StartDate.\r\nOptional.',
          ),
        ),
        SortOrder: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets sort Order - Ascending,Descending.'),
        ),
        StartIndex: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description(
            'Gets or sets the record index to start at. All items with a lower index will be dropped from the results.\r\nOptional.',
          ),
        ),
        UserId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets optional. Filter by user id.'),
        ),
      }),
    ),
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
          v.metadata({ readOnly: true }),
        ),
        GroupName: v.pipe(
          v.nullable(v.string()),
          v.description('Gets the group name.'),
          v.metadata({ readOnly: true }),
        ),
        LastUpdatedAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Gets the date when this DTO has been created.'),
          v.metadata({ readOnly: true }),
        ),
        Participants: v.pipe(
          v.nullable(v.array(v.string())),
          v.description('Gets the participants.'),
          v.metadata({ readOnly: true }),
        ),
        State: GroupStateTypeSchema,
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
      'CreateGroupDenied',
      'JoinGroupDenied',
      'LibraryAccessDenied',
    ]),
    v.description('Enum GroupUpdateType.'),
  ),
  v.metadata({ ref: 'GroupUpdateType' }),
)

export type GroupUpdateType = v.InferOutput<typeof GroupUpdateTypeSchema>

export const GuideInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      EndDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Gets or sets the end date.'),
      ),
      StartDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Gets or sets the start date.'),
      ),
    }),
  ),
  v.metadata({ ref: 'GuideInfo' }),
)

export type GuideInfo = v.InferOutput<typeof GuideInfoSchema>

export const VersionSchema = v.pipe(
  v.partial(
    v.strictObject({
      Build: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ readOnly: true }),
      ),
      Major: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ readOnly: true }),
      ),
      MajorRevision: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ readOnly: true }),
      ),
      Minor: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ readOnly: true }),
      ),
      MinorRevision: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ readOnly: true }),
      ),
      Revision: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'Version' }),
)

export type Version = v.InferOutput<typeof VersionSchema>

export const IPluginSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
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
        Name: v.pipe(
          v.nullable(v.string()),
          v.description('Gets the name of the plugin.'),
          v.metadata({ readOnly: true }),
        ),
        Version: VersionSchema,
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

export const ImageByNameInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      Context: v.pipe(v.nullable(v.string()), v.description('Gets or sets the context.')),
      FileLength: v.pipe(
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
        v.description('Gets or sets the length of the file.'),
      ),
      Format: v.pipe(v.nullable(v.string()), v.description('Gets or sets the format.')),
      Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
      Theme: v.pipe(v.nullable(v.string()), v.description('Gets or sets the theme.')),
    }),
  ),
  v.metadata({ ref: 'ImageByNameInfo' }),
)

export type ImageByNameInfo = v.InferOutput<typeof ImageByNameInfoSchema>

export const ImageFormatSchema = v.pipe(
  v.pipe(
    v.picklist(['Bmp', 'Gif', 'Jpg', 'Png', 'Webp']),
    v.description('Enum ImageOutputFormat.'),
  ),
  v.metadata({ ref: 'ImageFormat' }),
)

export type ImageFormat = v.InferOutput<typeof ImageFormatSchema>

export const ImageInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        BlurHash: v.pipe(v.nullable(v.string()), v.description('Gets or sets the blurhash.')),
        Height: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the height.'),
        ),
        ImageIndex: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the index of the image.'),
        ),
        ImageTag: v.pipe(v.nullable(v.string()), v.description('Gets or sets the image tag.')),
        ImageType: ImageTypeSchema,
        Path: v.pipe(v.nullable(v.string()), v.description('Gets or sets the path.')),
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
        Width: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the width.'),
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
        Name: v.pipe(
          v.nullable(v.string()),
          v.description('Gets the name.'),
          v.metadata({ readOnly: true }),
        ),
        SupportedImages: v.pipe(
          v.nullable(v.array(ImageTypeSchema)),
          v.description('Gets the supported image types.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('Class ImageProviderInfo.'),
  ),
  v.metadata({ ref: 'ImageProviderInfo' }),
)

export type ImageProviderInfo = v.InferOutput<typeof ImageProviderInfoSchema>

export const ImageSavingConventionSchema = v.pipe(
  v.picklist(['Legacy', 'Compatible']),
  v.metadata({ ref: 'ImageSavingConvention' }),
)

export type ImageSavingConvention = v.InferOutput<typeof ImageSavingConventionSchema>

export const InstallationInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Changelog: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the changelog for this version.'),
        ),
        Checksum: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets a checksum for the binary.'),
        ),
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
        SourceUrl: v.pipe(v.nullable(v.string()), v.description('Gets or sets the source URL.')),
        Version: VersionSchema,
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
        AlbumCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the album count.'),
        ),
        ArtistCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the artist count.'),
        ),
        BookCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the book count.'),
        ),
        BoxSetCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the box set count.'),
        ),
        EpisodeCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the episode count.'),
        ),
        ItemCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the item count.'),
        ),
        MovieCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the movie count.'),
        ),
        MusicVideoCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the music video count.'),
        ),
        ProgramCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the program count.'),
        ),
        SeriesCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the series count.'),
        ),
        SongCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the song count.'),
        ),
        TrailerCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the trailer count.'),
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

export const LibraryOptionInfoDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        DefaultEnabled: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether default enabled.'),
        ),
        Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets name.')),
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
        DefaultImageOptions: v.pipe(
          v.nullable(v.array(ImageOptionSchema)),
          v.description('Gets or sets the default image options.'),
        ),
        ImageFetchers: v.pipe(
          v.nullable(v.array(LibraryOptionInfoDtoSchema)),
          v.description('Gets or sets the image fetchers.'),
        ),
        MetadataFetchers: v.pipe(
          v.nullable(v.array(LibraryOptionInfoDtoSchema)),
          v.description('Gets or sets the metadata fetchers.'),
        ),
        SupportedImageTypes: v.pipe(
          v.nullable(v.array(ImageTypeSchema)),
          v.description('Gets or sets the supported image types.'),
        ),
        Type: v.pipe(v.nullable(v.string()), v.description('Gets or sets the type.')),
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
        MetadataReaders: v.pipe(
          v.nullable(v.array(LibraryOptionInfoDtoSchema)),
          v.description('Gets or sets the metadata readers.'),
        ),
        MetadataSavers: v.pipe(
          v.nullable(v.array(LibraryOptionInfoDtoSchema)),
          v.description('Gets or sets the metadata savers.'),
        ),
        SubtitleFetchers: v.pipe(
          v.nullable(v.array(LibraryOptionInfoDtoSchema)),
          v.description('Gets or sets the subtitle fetchers.'),
        ),
        TypeOptions: v.pipe(
          v.nullable(v.array(LibraryTypeOptionsDtoSchema)),
          v.description('Gets or sets the type options.'),
        ),
      }),
    ),
    v.description('Library options result dto.'),
  ),
  v.metadata({ ref: 'LibraryOptionsResultDto' }),
)

export type LibraryOptionsResultDto = v.InferOutput<typeof LibraryOptionsResultDtoSchema>

export const LibraryUpdateInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        CollectionFolders: v.nullable(v.array(v.string())),
        FoldersAddedTo: v.pipe(
          v.nullable(v.array(v.string())),
          v.description('Gets or sets the folders added to.'),
        ),
        FoldersRemovedFrom: v.pipe(
          v.nullable(v.array(v.string())),
          v.description('Gets or sets the folders removed from.'),
        ),
        IsEmpty: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
        ItemsAdded: v.pipe(
          v.nullable(v.array(v.string())),
          v.description('Gets or sets the items added.'),
        ),
        ItemsRemoved: v.pipe(
          v.nullable(v.array(v.string())),
          v.description('Gets or sets the items removed.'),
        ),
        ItemsUpdated: v.pipe(
          v.nullable(v.array(v.string())),
          v.description('Gets or sets the items updated.'),
        ),
      }),
    ),
    v.description('Class LibraryUpdateInfo.'),
  ),
  v.metadata({ ref: 'LibraryUpdateInfo' }),
)

export type LibraryUpdateInfo = v.InferOutput<typeof LibraryUpdateInfoSchema>

export const ListingsProviderInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      ChannelMappings: v.nullable(v.array(NameValuePairSchema)),
      Country: v.nullable(v.string()),
      EnableAllTuners: v.boolean(),
      EnabledTuners: v.nullable(v.array(v.string())),
      Id: v.nullable(v.string()),
      KidsCategories: v.nullable(v.array(v.string())),
      ListingsId: v.nullable(v.string()),
      MovieCategories: v.nullable(v.array(v.string())),
      MoviePrefix: v.nullable(v.string()),
      NewsCategories: v.nullable(v.array(v.string())),
      Password: v.nullable(v.string()),
      Path: v.nullable(v.string()),
      PreferredLanguage: v.nullable(v.string()),
      SportsCategories: v.nullable(v.array(v.string())),
      Type: v.nullable(v.string()),
      UserAgent: v.nullable(v.string()),
      Username: v.nullable(v.string()),
      ZipCode: v.nullable(v.string()),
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
  v.picklist(['Ok', 'Unavailable']),
  v.metadata({ ref: 'LiveTvServiceStatus' }),
)

export type LiveTvServiceStatus = v.InferOutput<typeof LiveTvServiceStatusSchema>

export const LiveTvServiceInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        HasUpdateAvailable: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether this instance has update available.',
          ),
        ),
        HomePageUrl: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the home page URL.'),
        ),
        IsVisible: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether this instance is visible.'),
        ),
        Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
        Status: LiveTvServiceStatusSchema,
        StatusMessage: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the status message.'),
        ),
        Tuners: v.nullable(v.array(v.string())),
        Version: v.pipe(v.nullable(v.string()), v.description('Gets or sets the version.')),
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
      EnabledUsers: v.pipe(
        v.nullable(v.array(v.string())),
        v.description('Gets or sets the enabled users.'),
      ),
      IsEnabled: v.pipe(
        v.boolean(),
        v.description('Gets or sets a value indicating whether this instance is enabled.'),
      ),
      Services: v.pipe(
        v.nullable(v.array(LiveTvServiceInfoSchema)),
        v.description('Gets or sets the services.'),
      ),
    }),
  ),
  v.metadata({ ref: 'LiveTvInfo' }),
)

export type LiveTvInfo = v.InferOutput<typeof LiveTvInfoSchema>

export const LocalizationOptionSchema = v.pipe(
  v.partial(v.strictObject({ Name: v.nullable(v.string()), Value: v.nullable(v.string()) })),
  v.metadata({ ref: 'LocalizationOption' }),
)

export type LocalizationOption = v.InferOutput<typeof LocalizationOptionSchema>

export const LogFileSchema = v.pipe(
  v.partial(
    v.strictObject({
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
    }),
  ),
  v.metadata({ ref: 'LogFile' }),
)

export type LogFile = v.InferOutput<typeof LogFileSchema>

export const MediaEncoderPathDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Path: v.pipe(v.nullable(v.string()), v.description('Gets or sets media encoder path.')),
        PathType: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets media encoder path type.'),
        ),
      }),
    ),
    v.description('Media Encoder Path Dto.'),
  ),
  v.metadata({ ref: 'MediaEncoderPathDto' }),
)

export type MediaEncoderPathDto = v.InferOutput<typeof MediaEncoderPathDtoSchema>

export const MediaPathDtoSchema = v.pipe(
  v.pipe(
    v.strictObject({
      Name: v.pipe(v.string(), v.description('Gets or sets the name of the library.')),
      Path: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the path to add.')),
      ),
      PathInfo: v.optional(MediaPathInfoSchema),
    }),
    v.description('Media Path dto.'),
  ),
  v.metadata({ ref: 'MediaPathDto' }),
)

export type MediaPathDto = v.InferOutput<typeof MediaPathDtoSchema>

export const MediaUpdateInfoDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Path: v.pipe(v.nullable(v.string()), v.description('Gets or sets media path.')),
        UpdateType: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets media update type.\r\nCreated, Modified, Deleted.'),
        ),
      }),
    ),
    v.description('Media Update Info Dto.'),
  ),
  v.metadata({ ref: 'MediaUpdateInfoDto' }),
)

export type MediaUpdateInfoDto = v.InferOutput<typeof MediaUpdateInfoDtoSchema>

export const ParentalRatingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
        Value: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the value.'),
        ),
      }),
    ),
    v.description('Class ParentalRating.'),
  ),
  v.metadata({ ref: 'ParentalRating' }),
)

export type ParentalRating = v.InferOutput<typeof ParentalRatingSchema>

export const MetadataEditorInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      ContentType: v.nullable(v.string()),
      ContentTypeOptions: v.nullable(v.array(NameValuePairSchema)),
      Countries: v.nullable(v.array(CountryInfoSchema)),
      Cultures: v.nullable(v.array(CultureDtoSchema)),
      ExternalIdInfos: v.nullable(v.array(ExternalIdInfoSchema)),
      ParentalRatingOptions: v.nullable(v.array(ParentalRatingSchema)),
    }),
  ),
  v.metadata({ ref: 'MetadataEditorInfo' }),
)

export type MetadataEditorInfo = v.InferOutput<typeof MetadataEditorInfoSchema>

export const MetadataOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        DisabledImageFetchers: v.nullable(v.array(v.string())),
        DisabledMetadataFetchers: v.nullable(v.array(v.string())),
        DisabledMetadataSavers: v.nullable(v.array(v.string())),
        ImageFetcherOrder: v.nullable(v.array(v.string())),
        ItemType: v.nullable(v.string()),
        LocalMetadataReaderOrder: v.nullable(v.array(v.string())),
        MetadataFetcherOrder: v.nullable(v.array(v.string())),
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
        NewIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the new position.'),
        ),
        PlaylistItemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the playlist identifier of the item.'),
        ),
      }),
    ),
    v.description('Class MovePlaylistItemRequestDto.'),
  ),
  v.metadata({ ref: 'MovePlaylistItemRequestDto' }),
)

export type MovePlaylistItemRequestDto = v.InferOutput<typeof MovePlaylistItemRequestDtoSchema>

export const MovieInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      IndexNumber: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      IsAutomated: v.boolean(),
      MetadataCountryCode: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the metadata country code.'),
      ),
      MetadataLanguage: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the metadata language.'),
      ),
      Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
      ParentIndexNumber: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      Path: v.pipe(v.nullable(v.string()), v.description('Gets or sets the path.')),
      PremiereDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      ProviderIds: v.pipe(
        v.nullable(v.record(v.string(), v.string())),
        v.description('Gets or sets the provider ids.'),
      ),
      Year: v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description('Gets or sets the year.'),
      ),
    }),
  ),
  v.metadata({ ref: 'MovieInfo' }),
)

export type MovieInfo = v.InferOutput<typeof MovieInfoSchema>

export const MovieInfoRemoteSearchQuerySchema = v.pipe(
  v.partial(
    v.strictObject({
      IncludeDisabledProviders: v.pipe(
        v.boolean(),
        v.description(
          'Gets or sets a value indicating whether disabled providers should be included.',
        ),
      ),
      ItemId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      SearchInfo: MovieInfoSchema,
      SearchProviderName: v.pipe(
        v.nullable(v.string()),
        v.description('Will only search within the given provider when set.'),
      ),
    }),
  ),
  v.metadata({ ref: 'MovieInfoRemoteSearchQuery' }),
)

export type MovieInfoRemoteSearchQuery = v.InferOutput<typeof MovieInfoRemoteSearchQuerySchema>

export const MusicVideoInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      Artists: v.nullable(v.array(v.string())),
      IndexNumber: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      IsAutomated: v.boolean(),
      MetadataCountryCode: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the metadata country code.'),
      ),
      MetadataLanguage: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the metadata language.'),
      ),
      Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
      ParentIndexNumber: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      Path: v.pipe(v.nullable(v.string()), v.description('Gets or sets the path.')),
      PremiereDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      ProviderIds: v.pipe(
        v.nullable(v.record(v.string(), v.string())),
        v.description('Gets or sets the provider ids.'),
      ),
      Year: v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description('Gets or sets the year.'),
      ),
    }),
  ),
  v.metadata({ ref: 'MusicVideoInfo' }),
)

export type MusicVideoInfo = v.InferOutput<typeof MusicVideoInfoSchema>

export const MusicVideoInfoRemoteSearchQuerySchema = v.pipe(
  v.partial(
    v.strictObject({
      IncludeDisabledProviders: v.pipe(
        v.boolean(),
        v.description(
          'Gets or sets a value indicating whether disabled providers should be included.',
        ),
      ),
      ItemId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      SearchInfo: MusicVideoInfoSchema,
      SearchProviderName: v.pipe(
        v.nullable(v.string()),
        v.description('Will only search within the given provider when set.'),
      ),
    }),
  ),
  v.metadata({ ref: 'MusicVideoInfoRemoteSearchQuery' }),
)

export type MusicVideoInfoRemoteSearchQuery = v.InferOutput<
  typeof MusicVideoInfoRemoteSearchQuerySchema
>

export const NewGroupRequestDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        GroupName: v.pipe(v.nullable(v.string()), v.description('Gets or sets the group name.')),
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

export const NotificationLevelSchema = v.pipe(
  v.picklist(['Normal', 'Warning', 'Error']),
  v.metadata({ ref: 'NotificationLevel' }),
)

export type NotificationLevel = v.InferOutput<typeof NotificationLevelSchema>

export const NotificationDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Gets or sets the notification date.'),
        ),
        Description: v.pipe(
          v.nullable(v.string()),
          v.description(
            "Gets or sets the notification's description. Defaults to an empty string.",
          ),
        ),
        Id: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the notification ID. Defaults to an empty string.'),
        ),
        IsRead: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether the notification has been read. Defaults to false.',
          ),
        ),
        Level: NotificationLevelSchema,
        Name: v.pipe(
          v.nullable(v.string()),
          v.description("Gets or sets the notification's name. Defaults to an empty string."),
        ),
        Url: v.pipe(
          v.nullable(v.string()),
          v.description("Gets or sets the notification's URL. Defaults to an empty string."),
        ),
        UserId: v.pipe(
          v.nullable(v.string()),
          v.description("Gets or sets the notification's user ID. Defaults to an empty string."),
        ),
      }),
    ),
    v.description('The notification DTO.'),
  ),
  v.metadata({ ref: 'NotificationDto' }),
)

export type NotificationDto = v.InferOutput<typeof NotificationDtoSchema>

export const NotificationResultDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Notifications: v.pipe(
          v.nullable(v.array(NotificationDtoSchema)),
          v.description('Gets or sets the current page of notifications.'),
        ),
        TotalRecordCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the total number of notifications.'),
        ),
      }),
    ),
    v.description('A list of notifications with the total record count for pagination.'),
  ),
  v.metadata({ ref: 'NotificationResultDto' }),
)

export type NotificationResultDto = v.InferOutput<typeof NotificationResultDtoSchema>

export const NotificationTypeInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      Category: v.nullable(v.string()),
      Enabled: v.boolean(),
      IsBasedOnUserEvent: v.boolean(),
      Name: v.nullable(v.string()),
      Type: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'NotificationTypeInfo' }),
)

export type NotificationTypeInfo = v.InferOutput<typeof NotificationTypeInfoSchema>

export const NotificationsSummaryDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        MaxUnreadNotificationLevel: NotificationLevelSchema,
        UnreadCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the number of unread notifications.'),
        ),
      }),
    ),
    v.description('The notification summary DTO.'),
  ),
  v.metadata({ ref: 'NotificationsSummaryDto' }),
)

export type NotificationsSummaryDto = v.InferOutput<typeof NotificationsSummaryDtoSchema>

export const ObjectGroupUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Data: v.pipe(
          v.nullable(v.any()),
          v.description('Gets the update data.'),
          v.metadata({ readOnly: true }),
        ),
        GroupId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets the group identifier.'),
          v.metadata({ readOnly: true }),
        ),
        Type: GroupUpdateTypeSchema,
      }),
    ),
    v.description('Class GroupUpdate.'),
  ),
  v.metadata({ ref: 'ObjectGroupUpdate' }),
)

export type ObjectGroupUpdate = v.InferOutput<typeof ObjectGroupUpdateSchema>

export const OpenLiveStreamDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        AudioStreamIndex: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the audio stream index.'),
        ),
        DeviceProfile: DeviceProfileSchema,
        DirectPlayProtocols: v.pipe(
          v.nullable(v.array(MediaProtocolSchema)),
          v.description('Gets or sets the device play protocols.'),
        ),
        EnableDirectPlay: v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets a value indicating whether to enable direct play.'),
        ),
        EnableDirectStream: v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets a value indicating whether to enale direct stream.'),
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
        MaxAudioChannels: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the max audio channels.'),
        ),
        MaxStreamingBitrate: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the max streaming bitrate.'),
        ),
        OpenToken: v.pipe(v.nullable(v.string()), v.description('Gets or sets the open token.')),
        PlaySessionId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the play session id.'),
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
        SubtitleStreamIndex: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the subtitle stream index.'),
        ),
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
      }),
    ),
    v.description('Open live stream dto.'),
  ),
  v.metadata({ ref: 'OpenLiveStreamDto' }),
)

export type OpenLiveStreamDto = v.InferOutput<typeof OpenLiveStreamDtoSchema>

export const VersionInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        VersionNumber: VersionSchema,
        changelog: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the changelog for this version.'),
        ),
        checksum: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets a checksum for the binary.'),
        ),
        repositoryName: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the repository name.'),
        ),
        repositoryUrl: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the repository url.'),
        ),
        sourceUrl: v.pipe(v.nullable(v.string()), v.description('Gets or sets the source URL.')),
        targetAbi: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the ABI that this version was built against.'),
        ),
        timestamp: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets a timestamp of when the binary was built.'),
        ),
        version: v.pipe(v.nullable(v.string()), v.description('Gets or sets the version.')),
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
        category: v.pipe(v.nullable(v.string()), v.description('Gets or sets the category.')),
        description: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Gets or sets a long description of the plugin containing features or helpful explanations.',
          ),
        ),
        guid: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Gets or sets the guid of the assembly associated with this plugin.\r\nThis is used to identify the proper item for automatic updates.',
          ),
        ),
        imageUrl: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the image url for the package.'),
        ),
        name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
        overview: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets a short overview of what the plugin does.'),
        ),
        owner: v.pipe(v.nullable(v.string()), v.description('Gets or sets the owner.')),
        versions: v.pipe(
          v.nullable(v.array(VersionInfoSchema)),
          v.description('Gets or sets the versions.'),
        ),
      }),
    ),
    v.description('Class PackageInfo.'),
  ),
  v.metadata({ ref: 'PackageInfo' }),
)

export type PackageInfo = v.InferOutput<typeof PackageInfoSchema>

export const PathSubstitutionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        From: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the value to substitute.'),
        ),
        To: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the value to substitution with.'),
        ),
      }),
    ),
    v.description('Defines the MediaBrowser.Model.Configuration.PathSubstitution.'),
  ),
  v.metadata({ ref: 'PathSubstitution' }),
)

export type PathSubstitution = v.InferOutput<typeof PathSubstitutionSchema>

export const PersonLookupInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      IndexNumber: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      IsAutomated: v.boolean(),
      MetadataCountryCode: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the metadata country code.'),
      ),
      MetadataLanguage: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the metadata language.'),
      ),
      Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
      ParentIndexNumber: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      Path: v.pipe(v.nullable(v.string()), v.description('Gets or sets the path.')),
      PremiereDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      ProviderIds: v.pipe(
        v.nullable(v.record(v.string(), v.string())),
        v.description('Gets or sets the provider ids.'),
      ),
      Year: v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description('Gets or sets the year.'),
      ),
    }),
  ),
  v.metadata({ ref: 'PersonLookupInfo' }),
)

export type PersonLookupInfo = v.InferOutput<typeof PersonLookupInfoSchema>

export const PersonLookupInfoRemoteSearchQuerySchema = v.pipe(
  v.partial(
    v.strictObject({
      IncludeDisabledProviders: v.pipe(
        v.boolean(),
        v.description(
          'Gets or sets a value indicating whether disabled providers should be included.',
        ),
      ),
      ItemId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      SearchInfo: PersonLookupInfoSchema,
      SearchProviderName: v.pipe(
        v.nullable(v.string()),
        v.description('Will only search within the given provider when set.'),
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
      UsersReset: v.pipe(
        v.nullable(v.array(v.string())),
        v.description('Gets or sets the users reset.'),
      ),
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
        AudioStreamIndex: v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        ControllingUserId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the controlling user identifier.'),
        ),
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
        MediaSourceId: v.nullable(v.string()),
        PlayCommand: PlayCommandSchema,
        StartIndex: v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
        SubtitleStreamIndex: v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    ),
    v.description('Class PlayRequest.'),
  ),
  v.metadata({ ref: 'PlayRequest' }),
)

export type PlayRequest = v.InferOutput<typeof PlayRequestSchema>

export const PlayRequestDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        PlayingItemPosition: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the position of the playing item in the queue.'),
        ),
        PlayingQueue: v.pipe(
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
          v.description('Gets or sets the playing queue.'),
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
  v.picklist(['NotAllowed', 'NoCompatibleStream', 'RateLimitExceeded']),
  v.metadata({ ref: 'PlaybackErrorCode' }),
)

export type PlaybackErrorCode = v.InferOutput<typeof PlaybackErrorCodeSchema>

export const PlaybackInfoDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        AllowAudioStreamCopy: v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets a value indicating whether to allow audio stream copy.'),
        ),
        AllowVideoStreamCopy: v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets a value indicating whether to enable video stream copy.'),
        ),
        AudioStreamIndex: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the audio stream index.'),
        ),
        AutoOpenLiveStream: v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets a value indicating whether to auto open the live stream.'),
        ),
        DeviceProfile: DeviceProfileSchema,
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
        LiveStreamId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the live stream id.'),
        ),
        MaxAudioChannels: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the max audio channels.'),
        ),
        MaxStreamingBitrate: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the max streaming bitrate.'),
        ),
        MediaSourceId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the media source id.'),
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
        SubtitleStreamIndex: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the subtitle stream index.'),
        ),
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
      }),
    ),
    v.description('Plabyback info dto.'),
  ),
  v.metadata({ ref: 'PlaybackInfoDto' }),
)

export type PlaybackInfoDto = v.InferOutput<typeof PlaybackInfoDtoSchema>

export const PlaybackInfoResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        ErrorCode: PlaybackErrorCodeSchema,
        MediaSources: v.pipe(
          v.nullable(v.array(MediaSourceInfoSchema)),
          v.description('Gets or sets the media sources.'),
        ),
        PlaySessionId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the play session identifier.'),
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
        AspectRatio: v.nullable(v.string()),
        AudioStreamIndex: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the index of the audio stream.'),
        ),
        Brightness: v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        CanSeek: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether this instance can seek.'),
        ),
        IsMuted: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether this instance is muted.'),
        ),
        IsPaused: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether this instance is paused.'),
        ),
        Item: BaseItemDtoSchema,
        ItemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the item identifier.'),
        ),
        LiveStreamId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the live stream identifier.'),
        ),
        MediaSourceId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the media version identifier.'),
        ),
        NowPlayingQueue: v.nullable(v.array(QueueItemSchema)),
        PlayMethod: PlayMethodSchema,
        PlaySessionId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the play session identifier.'),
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
        PlaylistItemId: v.nullable(v.string()),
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
        RepeatMode: RepeatModeSchema,
        SessionId: v.pipe(v.nullable(v.string()), v.description('Gets or sets the session id.')),
        SubtitleStreamIndex: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the index of the subtitle stream.'),
        ),
        VolumeLevel: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the volume level.'),
        ),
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
        AspectRatio: v.nullable(v.string()),
        AudioStreamIndex: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the index of the audio stream.'),
        ),
        Brightness: v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        CanSeek: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether this instance can seek.'),
        ),
        IsMuted: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether this instance is muted.'),
        ),
        IsPaused: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether this instance is paused.'),
        ),
        Item: BaseItemDtoSchema,
        ItemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the item identifier.'),
        ),
        LiveStreamId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the live stream identifier.'),
        ),
        MediaSourceId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the media version identifier.'),
        ),
        NowPlayingQueue: v.nullable(v.array(QueueItemSchema)),
        PlayMethod: PlayMethodSchema,
        PlaySessionId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the play session identifier.'),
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
        PlaylistItemId: v.nullable(v.string()),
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
        RepeatMode: RepeatModeSchema,
        SessionId: v.pipe(v.nullable(v.string()), v.description('Gets or sets the session id.')),
        SubtitleStreamIndex: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the index of the subtitle stream.'),
        ),
        VolumeLevel: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the volume level.'),
        ),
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
        Failed: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether this MediaBrowser.Model.Session.PlaybackStopInfo is failed.',
          ),
        ),
        Item: BaseItemDtoSchema,
        ItemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the item identifier.'),
        ),
        LiveStreamId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the live stream identifier.'),
        ),
        MediaSourceId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the media version identifier.'),
        ),
        NextMediaType: v.nullable(v.string()),
        NowPlayingQueue: v.nullable(v.array(QueueItemSchema)),
        PlaySessionId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the play session identifier.'),
        ),
        PlaylistItemId: v.nullable(v.string()),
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
        SessionId: v.pipe(v.nullable(v.string()), v.description('Gets or sets the session id.')),
      }),
    ),
    v.description('Class PlaybackStopInfo.'),
  ),
  v.metadata({ ref: 'PlaybackStopInfo' }),
)

export type PlaybackStopInfo = v.InferOutput<typeof PlaybackStopInfoSchema>

export const PlaylistCreationResultSchema = v.pipe(
  v.partial(v.strictObject({ Id: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })) })),
  v.metadata({ ref: 'PlaylistCreationResult' }),
)

export type PlaylistCreationResult = v.InferOutput<typeof PlaylistCreationResultSchema>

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
  v.partial(
    v.strictObject({
      Command: PlaystateCommandSchema,
      ControllingUserId: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the controlling user identifier.'),
      ),
      SeekPositionTicks: v.nullable(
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
    }),
  ),
  v.metadata({ ref: 'PlaystateRequest' }),
)

export type PlaystateRequest = v.InferOutput<typeof PlaystateRequestSchema>

export const PluginStatusSchema = v.pipe(
  v.pipe(
    v.picklist([
      'Active',
      'Restart',
      'Deleted',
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
        CanUninstall: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether the plugin can be uninstalled.'),
        ),
        ConfigurationFileName: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the name of the configuration file.'),
        ),
        Description: v.pipe(v.nullable(v.string()), v.description('Gets or sets the description.')),
        HasImage: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether this plugin has a valid image.'),
        ),
        Id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the unique id.'),
        ),
        Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
        Status: PluginStatusSchema,
        Version: VersionSchema,
      }),
    ),
    v.description(
      'This is a serializable stub class that is used by the api to provide information about installed plugins.',
    ),
  ),
  v.metadata({ ref: 'PluginInfo' }),
)

export type PluginInfo = v.InferOutput<typeof PluginInfoSchema>

export const PluginSecurityInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        IsMbSupporter: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether is mb supporter.'),
        ),
        SupporterKey: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the supporter key.'),
        ),
      }),
    ),
    v.description('Plugin security info.'),
  ),
  v.metadata({ ref: 'PluginSecurityInfo' }),
)

export type PluginSecurityInfo = v.InferOutput<typeof PluginSecurityInfoSchema>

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
        detail: v.nullable(v.string()),
        instance: v.nullable(v.string()),
        status: v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        title: v.nullable(v.string()),
        type: v.nullable(v.string()),
      }),
    ),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['detail', 'instance', 'status', 'title', 'type'].includes(key) ||
          v.safeParse(v.any(), value).success,
      ),
    ),
  ),
  v.metadata({ ref: 'ProblemDetails' }),
)

export type ProblemDetails = v.InferOutput<typeof ProblemDetailsSchema>

export const PublicSystemInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      Id: v.pipe(v.nullable(v.string()), v.description('Gets or sets the id.')),
      LocalAddress: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the local address.'),
      ),
      OperatingSystem: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the operating system.'),
      ),
      ProductName: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the product name. This is the AssemblyProduct name.'),
      ),
      ServerName: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the name of the server.'),
      ),
      StartupWizardCompleted: v.pipe(
        v.nullable(v.boolean()),
        v.description('Gets or sets a value indicating whether the startup wizard is completed.'),
      ),
      Version: v.pipe(v.nullable(v.string()), v.description('Gets or sets the server version.')),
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
    }),
  ),
  v.metadata({ ref: 'QueryFilters' }),
)

export type QueryFilters = v.InferOutput<typeof QueryFiltersSchema>

export const QueryFiltersLegacySchema = v.pipe(
  v.partial(
    v.strictObject({
      Genres: v.nullable(v.array(v.string())),
      OfficialRatings: v.nullable(v.array(v.string())),
      Tags: v.nullable(v.array(v.string())),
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
          v.description('Gets or sets the items to enqueue.'),
        ),
        Mode: GroupQueueModeSchema,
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
      Token: v.pipe(v.string(), v.description('Gets or sets the quick connect token.')),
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
          v.description('Gets a value indicating whether this request is authorized.'),
          v.metadata({ readOnly: true }),
        ),
        Authentication: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the private access token.'),
        ),
        Code: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Gets or sets the user facing code used so the user can quickly differentiate this request from others.',
          ),
        ),
        DateAdded: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('Gets or sets the DateTime that this request was created.'),
        ),
        Error: v.pipe(v.nullable(v.string()), v.description('Gets or sets an error message.')),
        Secret: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Gets or sets the secret value used to uniquely identify this request. Can be used to retrieve authentication information.',
          ),
        ),
      }),
    ),
    v.description('Stores the result of an incoming quick connect request.'),
  ),
  v.metadata({ ref: 'QuickConnectResult' }),
)

export type QuickConnectResult = v.InferOutput<typeof QuickConnectResultSchema>

export const QuickConnectStateSchema = v.pipe(
  v.pipe(v.picklist(['Unavailable', 'Available', 'Active']), v.description('Quick connect state.')),
  v.metadata({ ref: 'QuickConnectState' }),
)

export type QuickConnectState = v.InferOutput<typeof QuickConnectStateSchema>

export const RatingTypeSchema = v.pipe(
  v.picklist(['Score', 'Likes']),
  v.metadata({ ref: 'RatingType' }),
)

export type RatingType = v.InferOutput<typeof RatingTypeSchema>

export const ReadyRequestDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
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
        When: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Gets or sets when the request has been made by the client.'),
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
      BaselineItemName: v.nullable(v.string()),
      CategoryId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      Items: v.nullable(v.array(BaseItemDtoSchema)),
      RecommendationType: RecommendationTypeSchema,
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
        CommunityRating: v.pipe(
          v.nullable(v.number()),
          v.description('Gets or sets the community rating.'),
        ),
        Height: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the height.'),
        ),
        Language: v.pipe(v.nullable(v.string()), v.description('Gets or sets the language.')),
        ProviderName: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the name of the provider.'),
        ),
        RatingType: RatingTypeSchema,
        ThumbnailUrl: v.pipe(
          v.nullable(v.string()),
          v.description('Gets a url used for previewing a smaller version.'),
        ),
        Type: ImageTypeSchema,
        Url: v.pipe(v.nullable(v.string()), v.description('Gets or sets the URL.')),
        VoteCount: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the vote count.'),
        ),
        Width: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the width.'),
        ),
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
        Providers: v.pipe(
          v.nullable(v.array(v.string())),
          v.description('Gets or sets the providers.'),
        ),
        TotalRecordCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the total record count.'),
        ),
      }),
    ),
    v.description('Class RemoteImageResult.'),
  ),
  v.metadata({ ref: 'RemoteImageResult' }),
)

export type RemoteImageResult = v.InferOutput<typeof RemoteImageResultSchema>

type RemoteSearchResultType = {
  AlbumArtist?: RemoteSearchResultType | undefined
  Artists?: (RemoteSearchResultType[] | null) | undefined
  ImageUrl?: (string | null) | undefined
  IndexNumber?: (number | null) | undefined
  IndexNumberEnd?: (number | null) | undefined
  Name?: (string | null) | undefined
  Overview?: (string | null) | undefined
  ParentIndexNumber?: (number | null) | undefined
  PremiereDate?: (string | null) | undefined
  ProductionYear?: (number | null) | undefined
  ProviderIds?: ({ [key: string]: string } | null) | undefined
  SearchProviderName?: (string | null) | undefined
}

export const RemoteSearchResultSchema: v.GenericSchema<RemoteSearchResultType> = v.pipe(
  v.partial(
    v.strictObject({
      AlbumArtist: v.lazy(() => RemoteSearchResultSchema),
      Artists: v.nullable(v.array(v.lazy(() => RemoteSearchResultSchema))),
      ImageUrl: v.nullable(v.string()),
      IndexNumber: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      IndexNumberEnd: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
      Overview: v.nullable(v.string()),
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
      ProductionYear: v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description('Gets or sets the year.'),
      ),
      ProviderIds: v.pipe(
        v.nullable(v.record(v.string(), v.string())),
        v.description('Gets or sets the provider ids.'),
      ),
      SearchProviderName: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'RemoteSearchResult' }),
)

export type RemoteSearchResult = v.InferOutput<typeof RemoteSearchResultSchema>

export const RemoteSubtitleInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      Author: v.nullable(v.string()),
      Comment: v.nullable(v.string()),
      CommunityRating: v.nullable(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      DateCreated: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      DownloadCount: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      Format: v.nullable(v.string()),
      Id: v.nullable(v.string()),
      IsHashMatch: v.nullable(v.boolean()),
      Name: v.nullable(v.string()),
      ProviderName: v.nullable(v.string()),
      ThreeLetterISOLanguageName: v.nullable(v.string()),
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
          v.description('Gets or sets the playlist identifiers ot the items.'),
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
        Enabled: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether the repository is enabled.'),
        ),
        Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
        Url: v.pipe(v.nullable(v.string()), v.description('Gets or sets the URL.')),
      }),
    ),
    v.description('Class RepositoryInfo.'),
  ),
  v.metadata({ ref: 'RepositoryInfo' }),
)

export type RepositoryInfo = v.InferOutput<typeof RepositoryInfoSchema>

export const SearchHintSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Album: v.pipe(v.nullable(v.string()), v.description('Gets or sets the album.')),
        AlbumArtist: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the album artist.'),
        ),
        AlbumId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        Artists: v.pipe(
          v.nullable(v.array(v.string())),
          v.description('Gets or sets the artists.'),
        ),
        BackdropImageItemId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the backdrop image item identifier.'),
        ),
        BackdropImageTag: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the backdrop image tag.'),
        ),
        ChannelId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the channel identifier.'),
        ),
        ChannelName: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the name of the channel.'),
        ),
        EndDate: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        EpisodeCount: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the episode count.'),
        ),
        Id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        IndexNumber: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the index number.'),
        ),
        IsFolder: v.nullable(v.boolean()),
        ItemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the item id.'),
        ),
        MatchedTerm: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the matched term.'),
        ),
        MediaType: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the type of the media.'),
        ),
        Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
        ParentIndexNumber: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the parent index number.'),
        ),
        PrimaryImageAspectRatio: v.pipe(
          v.nullable(v.number()),
          v.description('Gets or sets the primary image aspect ratio.'),
        ),
        PrimaryImageTag: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the image tag.'),
        ),
        ProductionYear: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the production year.'),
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
        Series: v.pipe(v.nullable(v.string()), v.description('Gets or sets the series.')),
        SongCount: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the song count.'),
        ),
        StartDate: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        Status: v.nullable(v.string()),
        ThumbImageItemId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the thumb image item identifier.'),
        ),
        ThumbImageTag: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the thumb image tag.'),
        ),
        Type: v.pipe(v.nullable(v.string()), v.description('Gets or sets the type.')),
      }),
    ),
    v.description('Class SearchHintResult.'),
  ),
  v.metadata({ ref: 'SearchHint' }),
)

export type SearchHint = v.InferOutput<typeof SearchHintSchema>

export const SearchHintResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        SearchHints: v.pipe(
          v.nullable(v.array(SearchHintSchema)),
          v.description('Gets or sets the search hints.'),
        ),
        TotalRecordCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the total record count.'),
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

export const SendCommandTypeSchema = v.pipe(
  v.pipe(v.picklist(['Unpause', 'Pause', 'Stop', 'Seek']), v.description('Enum SendCommandType.')),
  v.metadata({ ref: 'SendCommandType' }),
)

export type SendCommandType = v.InferOutput<typeof SendCommandTypeSchema>

export const SendCommandSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Command: SendCommandTypeSchema,
        EmittedAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Gets the UTC time when this command has been emitted.'),
          v.metadata({ readOnly: true }),
        ),
        GroupId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets the group identifier.'),
          v.metadata({ readOnly: true }),
        ),
        PlaylistItemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets the playlist identifier of the playing item.'),
          v.metadata({ readOnly: true }),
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
          v.metadata({ readOnly: true }),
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
      }),
    ),
    v.description('Class SendCommand.'),
  ),
  v.metadata({ ref: 'SendCommand' }),
)

export type SendCommand = v.InferOutput<typeof SendCommandSchema>

export const SeriesInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      IndexNumber: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      IsAutomated: v.boolean(),
      MetadataCountryCode: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the metadata country code.'),
      ),
      MetadataLanguage: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the metadata language.'),
      ),
      Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
      ParentIndexNumber: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      Path: v.pipe(v.nullable(v.string()), v.description('Gets or sets the path.')),
      PremiereDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      ProviderIds: v.pipe(
        v.nullable(v.record(v.string(), v.string())),
        v.description('Gets or sets the provider ids.'),
      ),
      Year: v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description('Gets or sets the year.'),
      ),
    }),
  ),
  v.metadata({ ref: 'SeriesInfo' }),
)

export type SeriesInfo = v.InferOutput<typeof SeriesInfoSchema>

export const SeriesInfoRemoteSearchQuerySchema = v.pipe(
  v.partial(
    v.strictObject({
      IncludeDisabledProviders: v.pipe(
        v.boolean(),
        v.description(
          'Gets or sets a value indicating whether disabled providers should be included.',
        ),
      ),
      ItemId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      SearchInfo: SeriesInfoSchema,
      SearchProviderName: v.pipe(
        v.nullable(v.string()),
        v.description('Will only search within the given provider when set.'),
      ),
    }),
  ),
  v.metadata({ ref: 'SeriesInfoRemoteSearchQuery' }),
)

export type SeriesInfoRemoteSearchQuery = v.InferOutput<typeof SeriesInfoRemoteSearchQuerySchema>

export const SeriesStatusSchema = v.pipe(
  v.pipe(v.picklist(['Continuing', 'Ended']), v.description('Enum SeriesStatus.')),
  v.metadata({ ref: 'SeriesStatus' }),
)

export type SeriesStatus = v.InferOutput<typeof SeriesStatusSchema>

export const SeriesTimerInfoDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        ChannelId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('ChannelId of the recording.'),
        ),
        ChannelName: v.pipe(v.nullable(v.string()), v.description('ChannelName of the recording.')),
        ChannelPrimaryImageTag: v.nullable(v.string()),
        DayPattern: DayPatternSchema,
        Days: v.pipe(v.nullable(v.array(DayOfWeekSchema)), v.description('Gets or sets the days.')),
        EndDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The end date of the recording, in UTC.'),
        ),
        ExternalChannelId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the external channel identifier.'),
        ),
        ExternalId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the external identifier.'),
        ),
        ExternalProgramId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the external program identifier.'),
        ),
        Id: v.pipe(v.nullable(v.string()), v.description('Id of the recording.')),
        ImageTags: v.pipe(
          v.nullable(v.record(v.string(), v.string())),
          v.description('Gets or sets the image tags.'),
        ),
        IsPostPaddingRequired: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether this instance is post padding required.',
          ),
        ),
        IsPrePaddingRequired: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether this instance is pre padding required.',
          ),
        ),
        KeepUntil: KeepUntilSchema,
        KeepUpTo: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        Name: v.pipe(v.nullable(v.string()), v.description('Name of the recording.')),
        Overview: v.pipe(v.nullable(v.string()), v.description('Description of the recording.')),
        ParentBackdropImageTags: v.pipe(
          v.nullable(v.array(v.string())),
          v.description('Gets or sets the parent backdrop image tags.'),
        ),
        ParentBackdropItemId: v.pipe(
          v.nullable(v.string()),
          v.description(
            'If the item does not have any backdrops, this will hold the Id of the Parent that has one.',
          ),
        ),
        ParentPrimaryImageItemId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the parent primary image item identifier.'),
        ),
        ParentPrimaryImageTag: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the parent primary image tag.'),
        ),
        ParentThumbImageTag: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the parent thumb image tag.'),
        ),
        ParentThumbItemId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the parent thumb item id.'),
        ),
        PostPaddingSeconds: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the post padding seconds.'),
        ),
        PrePaddingSeconds: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the pre padding seconds.'),
        ),
        Priority: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the priority.'),
        ),
        ProgramId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the program identifier.'),
        ),
        RecordAnyChannel: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether [record any channel].'),
        ),
        RecordAnyTime: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether [record any time].'),
        ),
        RecordNewOnly: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether [record new only].'),
        ),
        ServerId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the server identifier.'),
        ),
        ServiceName: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the name of the service.'),
        ),
        SkipEpisodesInLibrary: v.boolean(),
        StartDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The start date of the recording, in UTC.'),
        ),
        Type: v.nullable(v.string()),
      }),
    ),
    v.description('Class SeriesTimerInfoDto.'),
  ),
  v.metadata({ ref: 'SeriesTimerInfoDto' }),
)

export type SeriesTimerInfoDto = v.InferOutput<typeof SeriesTimerInfoDtoSchema>

export const SeriesTimerInfoDtoQueryResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      Items: v.pipe(
        v.nullable(v.array(SeriesTimerInfoDtoSchema)),
        v.description('Gets or sets the items.'),
      ),
      StartIndex: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The index of the first record in Items.'),
      ),
      TotalRecordCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of records available.'),
      ),
    }),
  ),
  v.metadata({ ref: 'SeriesTimerInfoDtoQueryResult' }),
)

export type SeriesTimerInfoDtoQueryResult = v.InferOutput<
  typeof SeriesTimerInfoDtoQueryResultSchema
>

export const ServerConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        ActivityLogRetentionDays: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the number of days we should retain activity logs.'),
        ),
        AutoDiscovery: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether Autodiscovery is enabled.'),
        ),
        AutoDiscoveryTracing: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether Autodiscovery tracing is enabled.',
          ),
        ),
        BaseUrl: v.nullable(v.string()),
        CachePath: v.pipe(v.nullable(v.string()), v.description('Gets or sets the cache path.')),
        CertificatePassword: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Gets or sets the password required to access the X.509 certificate data in the file specified by MediaBrowser.Model.Configuration.ServerConfiguration.CertificatePath.',
          ),
        ),
        CertificatePath: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the filesystem path of an X.509 certificate to use for SSL.'),
        ),
        CodecsUsed: v.nullable(v.array(v.string())),
        ContentTypes: v.nullable(v.array(NameValuePairSchema)),
        CorsHosts: v.pipe(
          v.nullable(v.array(v.string())),
          v.description('Gets or sets the cors hosts.'),
        ),
        DisableLiveTvChannelUserDataName: v.boolean(),
        DisablePluginImages: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether plugin image should be disabled.'),
        ),
        DisplaySpecialsWithinSeasons: v.boolean(),
        EnableCaseSensitiveItemIds: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether [enable case sensitive item ids].',
          ),
        ),
        EnableDashboardResponseCaching: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether [enable dashboard response caching].\r\nAllows potential contributors without visual studio to modify production dashboard code and test changes.',
          ),
        ),
        EnableExternalContentInSuggestions: v.boolean(),
        EnableFolderView: v.boolean(),
        EnableGroupingIntoCollections: v.boolean(),
        EnableHttps: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether to use HTTPS.'),
        ),
        EnableIPV4: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether IPV4 capability is enabled.'),
        ),
        EnableIPV6: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether IPV6 capability is enabled.'),
        ),
        EnableMetrics: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether to enable prometheus metrics exporting.',
          ),
        ),
        EnableMultiSocketBinding: v.pipe(
          v.boolean(),
          v.description('Gets a value indicating whether multi-socket binding is available.'),
          v.metadata({ readOnly: true }),
        ),
        EnableNewOmdbSupport: v.boolean(),
        EnableNormalizedItemByNameIds: v.boolean(),
        EnableRemoteAccess: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether access outside of the LAN is permitted.',
          ),
        ),
        EnableSSDPTracing: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether detailed ssdp logs are sent to the console/log.\r\n"Emby.Dlna": "Debug" must be set in logging.default.json for this property to work.',
          ),
        ),
        EnableSimpleArtistDetection: v.boolean(),
        EnableSlowResponseWarning: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether slow server responses should be logged as a warning.',
          ),
        ),
        EnableUPnP: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether to enable automatic port forwarding.',
          ),
        ),
        GatewayMonitorPeriod: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Gets or sets the time (in seconds) between the pings of SSDP gateway monitor.',
          ),
        ),
        HDHomerunPortRange: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the ports that HDHomerun uses.'),
        ),
        HttpServerPortNumber: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the HTTP server port number.'),
        ),
        HttpsPortNumber: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the HTTPS server port number.'),
        ),
        IgnoreVirtualInterfaces: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether address names that match MediaBrowser.Model.Configuration.ServerConfiguration.VirtualInterfaceNames should be Ignore for the purposes of binding.',
          ),
        ),
        ImageExtractionTimeoutMs: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ImageSavingConvention: ImageSavingConventionSchema,
        IsPortAuthorized: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether this instance is port authorized.',
          ),
        ),
        IsRemoteIPFilterBlacklist: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether <seealso cref="P:MediaBrowser.Model.Configuration.ServerConfiguration.RemoteIPFilter" /> contains a blacklist or a whitelist. Default is a whitelist.',
          ),
        ),
        IsStartupWizardCompleted: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether this instance is first run.'),
        ),
        KnownProxies: v.pipe(
          v.nullable(v.array(v.string())),
          v.description('Gets or sets the known proxies.'),
        ),
        LibraryMetadataRefreshConcurrency: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the how many metadata refreshes can run concurrently.'),
        ),
        LibraryMonitorDelay: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Gets or sets the delay in seconds that we will wait after a file system change to try and discover what has been added/removed\r\nSome delay is necessary with some items because their creation is not atomic.  It involves the creation of several\r\ndifferent directories and files.',
          ),
        ),
        LibraryScanFanoutConcurrency: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the how the library scan fans out.'),
        ),
        LocalNetworkAddresses: v.pipe(
          v.nullable(v.array(v.string())),
          v.description(
            'Gets or sets the interface addresses which Jellyfin will bind to. If empty, all interfaces will be used.',
          ),
        ),
        LocalNetworkSubnets: v.pipe(
          v.nullable(v.array(v.string())),
          v.description('Gets or sets the subnets that are deemed to make up the LAN.'),
        ),
        LogFileRetentionDays: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the number of days we should retain log files.'),
        ),
        MaxAudiobookResume: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Gets or sets the remaining minutes of a book that can be played while still saving playstate. If this percentage is crossed playstate will be reset to the beginning and the item will be marked watched.',
          ),
        ),
        MaxResumePct: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Gets or sets the maximum percentage of an item that can be played while still saving playstate. If this percentage is crossed playstate will be reset to the beginning and the item will be marked watched.',
          ),
        ),
        MetadataCountryCode: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the metadata country code.'),
        ),
        MetadataNetworkPath: v.nullable(v.string()),
        MetadataOptions: v.nullable(v.array(MetadataOptionsSchema)),
        MetadataPath: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the metadata path.'),
        ),
        MinAudiobookResume: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Gets or sets the minimum minutes of a book that must be played in order for playstate to be updated.',
          ),
        ),
        MinResumeDurationSeconds: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Gets or sets the minimum duration that an item must have in order to be eligible for playstate updates..',
          ),
        ),
        MinResumePct: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Gets or sets the minimum percentage of an item that must be played in order for playstate to be updated.',
          ),
        ),
        PathSubstitutions: v.nullable(v.array(PathSubstitutionSchema)),
        PluginRepositories: v.nullable(v.array(RepositoryInfoSchema)),
        PreferredMetadataLanguage: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the preferred metadata language.'),
        ),
        PreviousVersion: VersionSchema,
        PreviousVersionStr: v.pipe(
          v.nullable(v.string()),
          v.description(
            "Gets or sets the stringified PreviousVersion to be stored/loaded,\r\nbecause System.Version itself isn't xml-serializable.",
          ),
        ),
        PublicHttpsPort: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the public HTTPS port.'),
        ),
        PublicPort: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the public mapped port.'),
        ),
        PublishedServerUriBySubnet: v.pipe(
          v.nullable(v.array(v.string())),
          v.description('Gets or sets PublishedServerUri to advertise for specific subnets.'),
        ),
        QuickConnectAvailable: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether quick connect is available for use on this server.',
          ),
        ),
        RemoteClientBitrateLimit: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        RemoteIPFilter: v.pipe(
          v.nullable(v.array(v.string())),
          v.description(
            'Gets or sets the filter for remote IP connectivity. Used in conjuntion with <seealso cref="P:MediaBrowser.Model.Configuration.ServerConfiguration.IsRemoteIPFilterBlacklist" />.',
          ),
        ),
        RemoveOldPlugins: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether older plugins should automatically be deleted from the plugin folder.',
          ),
        ),
        RequireHttps: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether the server should force connections over HTTPS.',
          ),
        ),
        SSDPTracingFilter: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Gets or sets a value indicating whether an IP address is to be used to filter the detailed ssdp logs that are being sent to the console/log.\r\nIf the setting "Emby.Dlna": "Debug" msut be set in logging.default.json for this property to work.',
          ),
        ),
        SaveMetadataHidden: v.boolean(),
        ServerName: v.nullable(v.string()),
        SkipDeserializationForBasicTypes: v.boolean(),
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
        SortRemoveCharacters: v.pipe(
          v.nullable(v.array(v.string())),
          v.description(
            'Gets or sets characters to be removed from strings to create a sort name.',
          ),
        ),
        SortRemoveWords: v.pipe(
          v.nullable(v.array(v.string())),
          v.description('Gets or sets words to be removed from strings to create a sort name.'),
        ),
        SortReplaceCharacters: v.pipe(
          v.nullable(v.array(v.string())),
          v.description(
            "Gets or sets characters to be replaced with a ' ' in strings to create a sort name.",
          ),
        ),
        TrustAllIP6Interfaces: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether all IPv6 interfaces should be treated as on the internal network.\r\nDepending on the address range implemented ULA ranges might not be used.',
          ),
        ),
        UDPPortRange: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets client udp port range.'),
        ),
        UDPSendCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the number of times SSDP UDP messages are sent.'),
        ),
        UDPSendDelay: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the delay between each groups of SSDP messages (in ms).'),
        ),
        UICulture: v.nullable(v.string()),
        UPnPCreateHttpPortMap: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether the http port should be mapped as part of UPnP automatic port forwarding.',
          ),
        ),
        UninstalledPlugins: v.nullable(v.array(v.string())),
        VirtualInterfaceNames: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Gets or sets a value indicating the interfaces that should be ignored. The list can be comma separated. <seealso cref="P:MediaBrowser.Model.Configuration.ServerConfiguration.IgnoreVirtualInterfaces" />.',
          ),
        ),
      }),
    ),
    v.description('Represents the server configuration.'),
  ),
  v.metadata({ ref: 'ServerConfiguration' }),
)

export type ServerConfiguration = v.InferOutput<typeof ServerConfigurationSchema>

export const SetChannelMappingDtoSchema = v.pipe(
  v.pipe(
    v.strictObject({
      ProviderChannelId: v.pipe(v.string(), v.description('Gets or sets the provider channel id.')),
      ProviderId: v.pipe(v.string(), v.description('Gets or sets the provider id.')),
      TunerChannelId: v.pipe(v.string(), v.description('Gets or sets the tuner channel id.')),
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
    v.partial(v.strictObject({ Mode: GroupRepeatModeSchema })),
    v.description('Class SetRepeatModeRequestDto.'),
  ),
  v.metadata({ ref: 'SetRepeatModeRequestDto' }),
)

export type SetRepeatModeRequestDto = v.InferOutput<typeof SetRepeatModeRequestDtoSchema>

export const SetShuffleModeRequestDtoSchema = v.pipe(
  v.pipe(
    v.partial(v.strictObject({ Mode: GroupShuffleModeSchema })),
    v.description('Class SetShuffleModeRequestDto.'),
  ),
  v.metadata({ ref: 'SetShuffleModeRequestDto' }),
)

export type SetShuffleModeRequestDto = v.InferOutput<typeof SetShuffleModeRequestDtoSchema>

export const SpecialViewOptionDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Id: v.pipe(v.nullable(v.string()), v.description('Gets or sets view option id.')),
        Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets view option name.')),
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
        MetadataCountryCode: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the metadata country code.'),
        ),
        PreferredMetadataLanguage: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the preferred language for the metadata.'),
        ),
        UICulture: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets UI language culture.'),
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
      EnableAutomaticPortMapping: v.pipe(
        v.boolean(),
        v.description('Gets or sets a value indicating whether enable automatic port mapping.'),
      ),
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
    v.partial(
      v.strictObject({
        CachePath: v.pipe(v.nullable(v.string()), v.description('Gets or sets the cache path.')),
        CanLaunchWebBrowser: v.boolean(),
        CanSelfRestart: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether this instance can self restart.'),
        ),
        CompletedInstallations: v.pipe(
          v.nullable(v.array(InstallationInfoSchema)),
          v.description('Gets or sets the completed installations.'),
        ),
        EncoderLocation: FFmpegLocationSchema,
        HasPendingRestart: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether this instance has pending restart.',
          ),
        ),
        HasUpdateAvailable: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether this instance has update available.',
          ),
        ),
        Id: v.pipe(v.nullable(v.string()), v.description('Gets or sets the id.')),
        InternalMetadataPath: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the internal metadata path.'),
        ),
        IsShuttingDown: v.boolean(),
        ItemsByNamePath: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the items by name path.'),
        ),
        LocalAddress: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the local address.'),
        ),
        LogPath: v.pipe(v.nullable(v.string()), v.description('Gets or sets the log path.')),
        OperatingSystem: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the operating system.'),
        ),
        OperatingSystemDisplayName: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the display name of the operating system.'),
        ),
        PackageName: v.pipe(v.nullable(v.string()), v.description('Get or sets the package name.')),
        ProductName: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the product name. This is the AssemblyProduct name.'),
        ),
        ProgramDataPath: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the program data path.'),
        ),
        ServerName: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the name of the server.'),
        ),
        StartupWizardCompleted: v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets a value indicating whether the startup wizard is completed.'),
        ),
        SupportsLibraryMonitor: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether [supports library monitor].'),
        ),
        SystemArchitecture: ArchitectureSchema,
        TranscodingTempPath: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the transcode path.'),
        ),
        Version: v.pipe(v.nullable(v.string()), v.description('Gets or sets the server version.')),
        WebPath: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the web UI resources path.'),
        ),
        WebSocketPortNumber: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the web socket port number.'),
        ),
      }),
    ),
    v.description('Class SystemInfo.'),
  ),
  v.metadata({ ref: 'SystemInfo' }),
)

export type SystemInfo = v.InferOutput<typeof SystemInfoSchema>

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
        EndTimeUtc: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Gets or sets the end time UTC.'),
        ),
        ErrorMessage: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the error message.'),
        ),
        Id: v.pipe(v.nullable(v.string()), v.description('Gets or sets the id.')),
        Key: v.pipe(v.nullable(v.string()), v.description('Gets or sets the key.')),
        LongErrorMessage: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the long error message.'),
        ),
        Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
        StartTimeUtc: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Gets or sets the start time UTC.'),
        ),
        Status: TaskCompletionStatusSchema,
      }),
    ),
    v.description('Class TaskExecutionInfo.'),
  ),
  v.metadata({ ref: 'TaskResult' }),
)

export type TaskResult = v.InferOutput<typeof TaskResultSchema>

export const TaskStateSchema = v.pipe(
  v.pipe(v.picklist(['Idle', 'Cancelling', 'Running']), v.description('Enum TaskState.')),
  v.metadata({ ref: 'TaskState' }),
)

export type TaskState = v.InferOutput<typeof TaskStateSchema>

export const TaskTriggerInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        DayOfWeek: DayOfWeekSchema,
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
        Type: v.pipe(v.nullable(v.string()), v.description('Gets or sets the type.')),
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
        Category: v.pipe(v.nullable(v.string()), v.description('Gets or sets the category.')),
        CurrentProgressPercentage: v.pipe(
          v.nullable(v.number()),
          v.description('Gets or sets the progress.'),
        ),
        Description: v.pipe(v.nullable(v.string()), v.description('Gets or sets the description.')),
        Id: v.pipe(v.nullable(v.string()), v.description('Gets or sets the id.')),
        IsHidden: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether this instance is hidden.'),
        ),
        Key: v.pipe(v.nullable(v.string()), v.description('Gets or sets the key.')),
        LastExecutionResult: TaskResultSchema,
        Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
        State: TaskStateSchema,
        Triggers: v.pipe(
          v.nullable(v.array(TaskTriggerInfoSchema)),
          v.description('Gets or sets the triggers.'),
        ),
      }),
    ),
    v.description('Class TaskInfo.'),
  ),
  v.metadata({ ref: 'TaskInfo' }),
)

export type TaskInfo = v.InferOutput<typeof TaskInfoSchema>

export const TimerEventInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      Id: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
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

export const TimerInfoDtoSchema = v.pipe(
  v.partial(
    v.strictObject({
      ChannelId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('ChannelId of the recording.'),
      ),
      ChannelName: v.pipe(v.nullable(v.string()), v.description('ChannelName of the recording.')),
      ChannelPrimaryImageTag: v.nullable(v.string()),
      EndDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The end date of the recording, in UTC.'),
      ),
      ExternalChannelId: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the external channel identifier.'),
      ),
      ExternalId: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the external identifier.'),
      ),
      ExternalProgramId: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the external program identifier.'),
      ),
      ExternalSeriesTimerId: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the external series timer identifier.'),
      ),
      Id: v.pipe(v.nullable(v.string()), v.description('Id of the recording.')),
      IsPostPaddingRequired: v.pipe(
        v.boolean(),
        v.description(
          'Gets or sets a value indicating whether this instance is post padding required.',
        ),
      ),
      IsPrePaddingRequired: v.pipe(
        v.boolean(),
        v.description(
          'Gets or sets a value indicating whether this instance is pre padding required.',
        ),
      ),
      KeepUntil: KeepUntilSchema,
      Name: v.pipe(v.nullable(v.string()), v.description('Name of the recording.')),
      Overview: v.pipe(v.nullable(v.string()), v.description('Description of the recording.')),
      ParentBackdropImageTags: v.pipe(
        v.nullable(v.array(v.string())),
        v.description('Gets or sets the parent backdrop image tags.'),
      ),
      ParentBackdropItemId: v.pipe(
        v.nullable(v.string()),
        v.description(
          'If the item does not have any backdrops, this will hold the Id of the Parent that has one.',
        ),
      ),
      PostPaddingSeconds: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Gets or sets the post padding seconds.'),
      ),
      PrePaddingSeconds: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Gets or sets the pre padding seconds.'),
      ),
      Priority: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Gets or sets the priority.'),
      ),
      ProgramId: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the program identifier.'),
      ),
      ProgramInfo: BaseItemDtoSchema,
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
      SeriesTimerId: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the series timer identifier.'),
      ),
      ServerId: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the server identifier.'),
      ),
      ServiceName: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the name of the service.'),
      ),
      StartDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The start date of the recording, in UTC.'),
      ),
      Status: RecordingStatusSchema,
      Type: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'TimerInfoDto' }),
)

export type TimerInfoDto = v.InferOutput<typeof TimerInfoDtoSchema>

export const TimerInfoDtoQueryResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      Items: v.pipe(
        v.nullable(v.array(TimerInfoDtoSchema)),
        v.description('Gets or sets the items.'),
      ),
      StartIndex: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The index of the first record in Items.'),
      ),
      TotalRecordCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of records available.'),
      ),
    }),
  ),
  v.metadata({ ref: 'TimerInfoDtoQueryResult' }),
)

export type TimerInfoDtoQueryResult = v.InferOutput<typeof TimerInfoDtoQueryResultSchema>

export const TrailerInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      IndexNumber: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      IsAutomated: v.boolean(),
      MetadataCountryCode: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the metadata country code.'),
      ),
      MetadataLanguage: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the metadata language.'),
      ),
      Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
      ParentIndexNumber: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      Path: v.pipe(v.nullable(v.string()), v.description('Gets or sets the path.')),
      PremiereDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      ProviderIds: v.pipe(
        v.nullable(v.record(v.string(), v.string())),
        v.description('Gets or sets the provider ids.'),
      ),
      Year: v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description('Gets or sets the year.'),
      ),
    }),
  ),
  v.metadata({ ref: 'TrailerInfo' }),
)

export type TrailerInfo = v.InferOutput<typeof TrailerInfoSchema>

export const TrailerInfoRemoteSearchQuerySchema = v.pipe(
  v.partial(
    v.strictObject({
      IncludeDisabledProviders: v.pipe(
        v.boolean(),
        v.description(
          'Gets or sets a value indicating whether disabled providers should be included.',
        ),
      ),
      ItemId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      SearchInfo: TrailerInfoSchema,
      SearchProviderName: v.pipe(
        v.nullable(v.string()),
        v.description('Will only search within the given provider when set.'),
      ),
    }),
  ),
  v.metadata({ ref: 'TrailerInfoRemoteSearchQuery' }),
)

export type TrailerInfoRemoteSearchQuery = v.InferOutput<typeof TrailerInfoRemoteSearchQuerySchema>

export const TunerHostInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      AllowHWTranscoding: v.boolean(),
      DeviceId: v.nullable(v.string()),
      EnableStreamLooping: v.boolean(),
      FriendlyName: v.nullable(v.string()),
      Id: v.nullable(v.string()),
      ImportFavoritesOnly: v.boolean(),
      Source: v.nullable(v.string()),
      TunerCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      Type: v.nullable(v.string()),
      Url: v.nullable(v.string()),
      UserAgent: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'TunerHostInfo' }),
)

export type TunerHostInfo = v.InferOutput<typeof TunerHostInfoSchema>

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
        LibraryOptions: LibraryOptionsSchema,
      }),
    ),
    v.description('Update library options dto.'),
  ),
  v.metadata({ ref: 'UpdateLibraryOptionsDto' }),
)

export type UpdateLibraryOptionsDto = v.InferOutput<typeof UpdateLibraryOptionsDtoSchema>

export const UpdateUserEasyPasswordSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        NewPassword: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the new sha1-hashed password.'),
        ),
        NewPw: v.pipe(v.nullable(v.string()), v.description('Gets or sets the new password.')),
        ResetPassword: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether to reset the password.'),
        ),
      }),
    ),
    v.description('The update user easy password request body.'),
  ),
  v.metadata({ ref: 'UpdateUserEasyPassword' }),
)

export type UpdateUserEasyPassword = v.InferOutput<typeof UpdateUserEasyPasswordSchema>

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
      Data: v.pipe(v.string(), v.description('Gets or sets the subtitle data.')),
      Format: v.pipe(v.string(), v.description('Gets or sets the subtitle format.')),
      IsForced: v.pipe(
        v.boolean(),
        v.description('Gets or sets a value indicating whether the subtitle is forced.'),
      ),
      Language: v.pipe(v.string(), v.description('Gets or sets the subtitle language.')),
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
          v.metadata({ readOnly: true }),
        ),
        ResponseTransmissionTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Gets the UTC time when response has been sent.'),
          v.metadata({ readOnly: true }),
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
        IsFile: v.pipe(v.nullable(v.boolean()), v.description('Gets or sets is path file.')),
        Path: v.pipe(v.nullable(v.string()), v.description('Gets or sets the path.')),
        ValidateWritable: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether validate if path is writable.'),
        ),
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
        CollectionType: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the type of the collection.'),
        ),
        ItemId: v.pipe(v.nullable(v.string()), v.description('Gets or sets the item identifier.')),
        LibraryOptions: LibraryOptionsSchema,
        Locations: v.pipe(
          v.nullable(v.array(v.string())),
          v.description('Gets or sets the locations.'),
        ),
        Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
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

export const WakeOnLanInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        MacAddress: v.pipe(
          v.nullable(v.string()),
          v.description('Gets the MAC address of the device.'),
        ),
        Port: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the wake-on-LAN port.'),
        ),
      }),
    ),
    v.description('Provides the MAC address and port for wake-on-LAN functionality.'),
  ),
  v.metadata({ ref: 'WakeOnLanInfo' }),
)

export type WakeOnLanInfo = v.InferOutput<typeof WakeOnLanInfoSchema>

export const CustomAuthenticationSecurityScheme = {
  description: 'API key header parameter',
  in: 'header',
  name: 'X-Emby-Authorization',
  type: 'apiKey',
}
