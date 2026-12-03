import { t } from 'elysia'

export const UserGroupIdSchema = t.UnionEnum(
  ['Nothing', 'Limited', 'Regular', 'Trusted', 'Moderator', 'Admin'],
  { default: undefined },
)

export const UserLanguageProficiencySchema = t.UnionEnum(
  ['Nothing', 'Basics', 'Intermediate', 'Advanced', 'Native'],
  { default: undefined },
)

export const UserKnownLanguageContractSchema = t.Object(
  {
    cultureCode: t.Optional(t.Union([t.String(), t.Null()])),
    proficiency: t.Optional(UserLanguageProficiencySchema),
  },
  { additionalProperties: false },
)

export const EntryThumbForApiContractSchema = t.Object(
  {
    mime: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    urlOriginal: t.Optional(t.Union([t.String(), t.Null()])),
    urlSmallThumb: t.Optional(t.Union([t.String(), t.Null()])),
    urlThumb: t.Optional(t.Union([t.String(), t.Null()])),
    urlTinyThumb: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const OldUsernameContractSchema = t.Object(
  { date: t.Optional(t.Date()), oldName: t.Optional(t.Union([t.String(), t.Null()])) },
  { additionalProperties: false },
)

export const UserForApiContractSchema = t.Object(
  {
    active: t.Optional(t.Boolean()),
    groupId: t.Optional(UserGroupIdSchema),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    knownLanguages: t.Optional(t.Union([t.Array(UserKnownLanguageContractSchema), t.Null()])),
    mainPicture: t.Optional(EntryThumbForApiContractSchema),
    memberSince: t.Optional(t.Date()),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    oldUsernames: t.Optional(t.Union([t.Array(OldUsernameContractSchema), t.Null()])),
    verifiedArtist: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const EntryStatusSchema = t.UnionEnum(['Draft', 'Finished', 'Approved', 'Locked'], {
  default: undefined,
})

export const ArchivedObjectVersionForApiContractSchema = t.Object(
  {
    agentName: t.Optional(t.Union([t.String(), t.Null()])),
    anythingChanged: t.Optional(t.Boolean()),
    author: t.Optional(UserForApiContractSchema),
    changedFields: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    created: t.Optional(t.Date()),
    hidden: t.Optional(t.Boolean()),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    isSnapshot: t.Optional(t.Boolean()),
    notes: t.Optional(t.Union([t.String(), t.Null()])),
    reason: t.Optional(t.Union([t.String(), t.Null()])),
    status: t.Optional(EntryStatusSchema),
    version: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const EntryEditEventSchema = t.UnionEnum(['Created', 'Updated', 'Deleted', 'Restored'], {
  default: undefined,
})

export const ArtistTypeSchema = t.UnionEnum(
  [
    'Unknown',
    'Circle',
    'Label',
    'Producer',
    'Animator',
    'Illustrator',
    'Lyricist',
    'Vocaloid',
    'UTAU',
    'CeVIO',
    'OtherVoiceSynthesizer',
    'OtherVocalist',
    'OtherGroup',
    'OtherIndividual',
    'Utaite',
    'Band',
    'Vocalist',
    'Character',
    'SynthesizerV',
    'CoverArtist',
  ],
  { default: undefined },
)

export const ContentLanguageSelectionSchema = t.UnionEnum(
  ['Unspecified', 'Japanese', 'Romaji', 'English'],
  { default: undefined },
)

export const DiscTypeSchema = t.UnionEnum(
  [
    'Unknown',
    'Album',
    'Single',
    'EP',
    'SplitAlbum',
    'Compilation',
    'Video',
    'Artbook',
    'Game',
    'Fanmade',
    'Instrumental',
    'Other',
  ],
  { default: undefined },
)

export const EntryTypeSchema = t.UnionEnum(
  [
    'Undefined',
    'Album',
    'Artist',
    'DiscussionTopic',
    'PV',
    'ReleaseEvent',
    'ReleaseEventSeries',
    'Song',
    'SongList',
    'Tag',
    'User',
    'Venue',
  ],
  { default: undefined },
)

export const EventCategorySchema = t.UnionEnum(
  [
    'Unspecified',
    'AlbumRelease',
    'Anniversary',
    'Club',
    'Concert',
    'Contest',
    'Convention',
    'Other',
    'Festival',
  ],
  { default: undefined },
)

export const LocalizedStringContractSchema = t.Object(
  {
    language: t.Optional(ContentLanguageSelectionSchema),
    value: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const PVExtendedMetadataSchema = t.Object(
  { json: t.Optional(t.Union([t.String(), t.Null()])) },
  { additionalProperties: false },
)

export const PVTypeSchema = t.UnionEnum(['Original', 'Reprint', 'Other'], { default: undefined })

export const PVServiceSchema = t.UnionEnum(
  [
    'NicoNicoDouga',
    'Youtube',
    'SoundCloud',
    'Vimeo',
    'Piapro',
    'Bilibili',
    'File',
    'LocalFile',
    'Creofuga',
    'Bandcamp',
  ],
  { default: undefined },
)

export const PVContractSchema = t.Object(
  {
    author: t.Optional(t.Union([t.String(), t.Null()])),
    createdBy: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    disabled: t.Optional(t.Boolean()),
    extendedMetadata: t.Optional(PVExtendedMetadataSchema),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    length: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    publishDate: t.Optional(t.Union([t.Date(), t.Null()])),
    pvId: t.Optional(t.Union([t.String(), t.Null()])),
    pvType: t.Optional(PVTypeSchema),
    service: t.Optional(PVServiceSchema),
    thumbUrl: t.Optional(t.Union([t.String(), t.Null()])),
    url: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const SongListFeaturedCategorySchema = t.UnionEnum(
  ['Nothing', 'Concerts', 'VocaloidRanking', 'Pools', 'Other'],
  { default: undefined },
)

export const SongTypeSchema = t.UnionEnum(
  [
    'Unspecified',
    'Original',
    'Remaster',
    'Remix',
    'Cover',
    'Arrangement',
    'Instrumental',
    'Mashup',
    'MusicPV',
    'DramaPV',
    'Live',
    'Illustration',
    'Other',
  ],
  { default: undefined },
)

export const TagBaseContractSchema = t.Object(
  {
    additionalNames: t.Optional(t.Union([t.String(), t.Null()])),
    categoryName: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    urlSlug: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const TagUsageForApiContractSchema = t.Object(
  {
    count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    tag: t.Optional(TagBaseContractSchema),
  },
  { additionalProperties: false },
)

export const WebLinkCategorySchema = t.UnionEnum(['Official', 'Commercial', 'Reference', 'Other'], {
  default: undefined,
})

export const ArchivedWebLinkContractSchema = t.Object(
  {
    category: t.Optional(WebLinkCategorySchema),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    disabled: t.Optional(t.Boolean()),
    url: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const EntryForApiContractSchema = t.Object(
  {
    activityDate: t.Optional(t.Union([t.Date(), t.Null()])),
    additionalNames: t.Optional(t.Union([t.String(), t.Null()])),
    artistString: t.Optional(t.Union([t.String(), t.Null()])),
    artistType: t.Optional(ArtistTypeSchema),
    createDate: t.Optional(t.Date()),
    defaultName: t.Optional(t.Union([t.String(), t.Null()])),
    defaultNameLanguage: t.Optional(ContentLanguageSelectionSchema),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    discType: t.Optional(DiscTypeSchema),
    entryType: t.Optional(EntryTypeSchema),
    eventCategory: t.Optional(EventCategorySchema),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    mainPicture: t.Optional(EntryThumbForApiContractSchema),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    names: t.Optional(t.Union([t.Array(LocalizedStringContractSchema), t.Null()])),
    pvs: t.Optional(t.Union([t.Array(PVContractSchema), t.Null()])),
    releaseEventSeriesName: t.Optional(t.Union([t.String(), t.Null()])),
    songListFeaturedCategory: t.Optional(SongListFeaturedCategorySchema),
    songType: t.Optional(SongTypeSchema),
    status: t.Optional(EntryStatusSchema),
    tagCategoryName: t.Optional(t.Union([t.String(), t.Null()])),
    tags: t.Optional(t.Union([t.Array(TagUsageForApiContractSchema), t.Null()])),
    urlSlug: t.Optional(t.Union([t.String(), t.Null()])),
    version: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    webLinks: t.Optional(t.Union([t.Array(ArchivedWebLinkContractSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const ActivityEntryForApiContractSchema = t.Object(
  {
    archivedVersion: t.Optional(ArchivedObjectVersionForApiContractSchema),
    author: t.Optional(UserForApiContractSchema),
    createDate: t.Optional(t.Date()),
    editEvent: t.Optional(EntryEditEventSchema),
    entry: t.Optional(EntryForApiContractSchema),
  },
  { additionalProperties: false },
)

export const ActivityEntryForApiContractPartialFindResultSchema = t.Object(
  {
    items: t.Optional(t.Union([t.Array(ActivityEntryForApiContractSchema), t.Null()])),
    term: t.Optional(t.Union([t.String(), t.Null()])),
    totalCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const ActivityEntryOptionalFieldsSchema = t.UnionEnum(['None', 'ArchivedVersion', 'Entry'], {
  default: undefined,
})

export const ActivityEntrySortRuleSchema = t.UnionEnum(['CreateDateDescending', 'CreateDate'], {
  default: undefined,
})

export const AdvancedFilterTypeSchema = t.UnionEnum(
  [
    'Nothing',
    'ArtistType',
    'WebLink',
    'HasUserAccount',
    'RootVoicebank',
    'VoiceProvider',
    'HasStoreLink',
    'HasTracks',
    'NoCoverPicture',
    'HasAlbum',
    'HasOriginalMedia',
    'HasMedia',
    'HasMultipleVoicebanks',
    'HasPublishDate',
    'Lyrics',
    'LyricsContent',
  ],
  { default: undefined },
)

export const AdvancedSearchFilterParamsSchema = t.Object(
  {
    filterType: t.Optional(AdvancedFilterTypeSchema),
    negate: t.Optional(t.Boolean()),
    param: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const OptionalDateTimeContractSchema = t.Object(
  {
    day: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    formatted: t.Optional(t.Union([t.String(), t.Null()])),
    isEmpty: t.Optional(t.Boolean()),
    month: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    year: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const ArtistContractSchema = t.Object(
  {
    additionalNames: t.Optional(t.Union([t.String(), t.Null()])),
    artistType: t.Optional(ArtistTypeSchema),
    deleted: t.Optional(t.Boolean()),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    pictureMime: t.Optional(t.Union([t.String(), t.Null()])),
    releaseDate: t.Optional(t.Union([t.Date(), t.Null()])),
    status: t.Optional(EntryStatusSchema),
    version: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const ArtistEventRolesSchema = t.UnionEnum(
  [
    'Default',
    'Dancer',
    'DJ',
    'Instrumentalist',
    'Organizer',
    'Promoter',
    'VJ',
    'Vocalist',
    'VoiceManipulator',
    'OtherPerformer',
    'Other',
  ],
  { default: undefined },
)

export const ArtistForEventContractSchema = t.Object(
  {
    artist: t.Optional(ArtistContractSchema),
    effectiveRoles: t.Optional(ArtistEventRolesSchema),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    roles: t.Optional(ArtistEventRolesSchema),
  },
  { additionalProperties: false },
)

export const WebLinkContractSchema = t.Object(
  {
    category: t.Optional(WebLinkCategorySchema),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    descriptionOrUrl: t.Optional(t.Union([t.String(), t.Null()])),
    disabled: t.Optional(t.Boolean()),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    url: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ReleaseEventSeriesContractSchema = t.Object(
  {
    additionalNames: t.Optional(t.Union([t.String(), t.Null()])),
    category: t.Optional(EventCategorySchema),
    deleted: t.Optional(t.Boolean()),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    pictureMime: t.Optional(t.Union([t.String(), t.Null()])),
    status: t.Optional(EntryStatusSchema),
    urlSlug: t.Optional(t.Union([t.String(), t.Null()])),
    version: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    webLinks: t.Optional(t.Union([t.Array(WebLinkContractSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const SongListBaseContractSchema = t.Object(
  {
    featuredCategory: t.Optional(SongListFeaturedCategorySchema),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const OptionalGeoPointContractSchema = t.Object(
  {
    formatted: t.Optional(t.Union([t.String(), t.Null()])),
    hasValue: t.Optional(t.Boolean()),
    latitude: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
    longitude: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
  },
  { additionalProperties: false },
)

export const VenueContractSchema = t.Object(
  {
    additionalNames: t.Optional(t.Union([t.String(), t.Null()])),
    address: t.Optional(t.Union([t.String(), t.Null()])),
    addressCountryCode: t.Optional(t.Union([t.String(), t.Null()])),
    coordinates: t.Optional(OptionalGeoPointContractSchema),
    deleted: t.Optional(t.Boolean()),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    status: t.Optional(EntryStatusSchema),
    version: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    webLinks: t.Optional(t.Union([t.Array(WebLinkContractSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const ReleaseEventContractSchema = t.Object(
  {
    additionalNames: t.Optional(t.Union([t.String(), t.Null()])),
    category: t.Optional(EventCategorySchema),
    customName: t.Optional(t.Boolean()),
    date: t.Optional(t.Union([t.Date(), t.Null()])),
    deleted: t.Optional(t.Boolean()),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    endDate: t.Optional(t.Union([t.Date(), t.Null()])),
    hasVenueOrVenueName: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    inheritedCategory: t.Optional(EventCategorySchema),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    pictureMime: t.Optional(t.Union([t.String(), t.Null()])),
    series: t.Optional(ReleaseEventSeriesContractSchema),
    songList: t.Optional(SongListBaseContractSchema),
    status: t.Optional(EntryStatusSchema),
    urlSlug: t.Optional(t.Union([t.String(), t.Null()])),
    venue: t.Optional(VenueContractSchema),
    venueName: t.Optional(t.Union([t.String(), t.Null()])),
    version: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const WebLinkForApiContractSchema = t.Object(
  {
    category: t.Optional(WebLinkCategorySchema),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    descriptionOrUrl: t.Optional(t.Union([t.String(), t.Null()])),
    disabled: t.Optional(t.Boolean()),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    url: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const VenueForApiContractSchema = t.Object(
  {
    additionalNames: t.Optional(t.Union([t.String(), t.Null()])),
    address: t.Optional(t.Union([t.String(), t.Null()])),
    addressCountryCode: t.Optional(t.Union([t.String(), t.Null()])),
    coordinates: t.Optional(OptionalGeoPointContractSchema),
    deleted: t.Optional(t.Boolean()),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    events: t.Optional(t.Union([t.Array(ReleaseEventContractSchema), t.Null()])),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    names: t.Optional(t.Union([t.Array(LocalizedStringContractSchema), t.Null()])),
    status: t.Optional(EntryStatusSchema),
    version: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    webLinks: t.Optional(t.Union([t.Array(WebLinkForApiContractSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const ReleaseEventForApiContractSchema = t.Object(
  {
    additionalNames: t.Optional(t.Union([t.String(), t.Null()])),
    artists: t.Optional(t.Union([t.Array(ArtistForEventContractSchema), t.Null()])),
    category: t.Optional(EventCategorySchema),
    date: t.Optional(t.Union([t.Date(), t.Null()])),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    endDate: t.Optional(t.Union([t.Date(), t.Null()])),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    mainPicture: t.Optional(EntryThumbForApiContractSchema),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    names: t.Optional(t.Union([t.Array(LocalizedStringContractSchema), t.Null()])),
    pvs: t.Optional(t.Union([t.Array(PVContractSchema), t.Null()])),
    series: t.Optional(ReleaseEventSeriesContractSchema),
    seriesId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    seriesNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    seriesSuffix: t.Optional(t.Union([t.String(), t.Null()])),
    songList: t.Optional(SongListBaseContractSchema),
    status: t.Optional(EntryStatusSchema),
    tags: t.Optional(t.Union([t.Array(TagUsageForApiContractSchema), t.Null()])),
    urlSlug: t.Optional(t.Union([t.String(), t.Null()])),
    venue: t.Optional(VenueForApiContractSchema),
    venueName: t.Optional(t.Union([t.String(), t.Null()])),
    version: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    webLinks: t.Optional(t.Union([t.Array(WebLinkForApiContractSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const AlbumContractSchema = t.Object(
  {
    additionalNames: t.Optional(t.Union([t.String(), t.Null()])),
    artistString: t.Optional(t.Union([t.String(), t.Null()])),
    coverPictureMime: t.Optional(t.Union([t.String(), t.Null()])),
    createDate: t.Optional(t.Date()),
    deleted: t.Optional(t.Boolean()),
    discType: t.Optional(DiscTypeSchema),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    ratingAverage: t.Optional(t.Number({ format: 'double' })),
    ratingCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    releaseDate: t.Optional(OptionalDateTimeContractSchema),
    releaseEvent: t.Optional(ReleaseEventForApiContractSchema),
    status: t.Optional(EntryStatusSchema),
    version: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const DiscMediaTypeSchema = t.UnionEnum(['Audio', 'Video'], { default: undefined })

export const AlbumDiscPropertiesContractSchema = t.Object(
  {
    discNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    mediaType: t.Optional(DiscMediaTypeSchema),
    name: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ArtistCategoriesSchema = t.UnionEnum(
  [
    'Nothing',
    'Vocalist',
    'Producer',
    'Animator',
    'Label',
    'Circle',
    'Other',
    'Band',
    'Illustrator',
    'Subject',
  ],
  { default: undefined },
)

export const ArtistRolesSchema = t.UnionEnum(
  [
    'Default',
    'Animator',
    'Arranger',
    'Composer',
    'Distributor',
    'Illustrator',
    'Instrumentalist',
    'Lyricist',
    'Mastering',
    'Publisher',
    'Vocalist',
    'VoiceManipulator',
    'Other',
    'Mixer',
    'Chorus',
    'Encoder',
    'VocalDataProvider',
  ],
  { default: undefined },
)

export const ArtistForAlbumForApiContractSchema = t.Object(
  {
    artist: t.Optional(ArtistContractSchema),
    categories: t.Optional(ArtistCategoriesSchema),
    effectiveRoles: t.Optional(ArtistRolesSchema),
    isSupport: t.Optional(t.Boolean()),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    roles: t.Optional(ArtistRolesSchema),
  },
  { additionalProperties: false },
)

export const AlbumIdentifierContractSchema = t.Object(
  { value: t.Optional(t.Union([t.String(), t.Null()])) },
  { additionalProperties: false },
)

export const SongVoteRatingSchema = t.UnionEnum(['Nothing', 'Dislike', 'Like', 'Favorite'], {
  default: undefined,
})

export const ArtistForSongContractSchema = t.Object(
  {
    artist: t.Optional(ArtistContractSchema),
    categories: t.Optional(ArtistCategoriesSchema),
    effectiveRoles: t.Optional(ArtistRolesSchema),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    isCustomName: t.Optional(t.Boolean()),
    isSupport: t.Optional(t.Boolean()),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    roles: t.Optional(ArtistRolesSchema),
  },
  { additionalProperties: false },
)

export const TranslationTypeSchema = t.UnionEnum(['Original', 'Romanized', 'Translation'], {
  default: undefined,
})

export const LyricsForSongContractSchema = t.Object(
  {
    cultureCode: t.Optional(t.Union([t.String({ default: '' }), t.Null()])),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    source: t.Optional(t.Union([t.String({ default: '' }), t.Null()])),
    translationType: t.Optional(TranslationTypeSchema),
    url: t.Optional(t.Union([t.String({ default: '' }), t.Null()])),
    value: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const PVServicesSchema = t.UnionEnum(
  [
    'Nothing',
    'NicoNicoDouga',
    'Youtube',
    'SoundCloud',
    'Vimeo',
    'Piapro',
    'Bilibili',
    'File',
    'LocalFile',
    'Creofuga',
    'Bandcamp',
  ],
  { default: undefined },
)

export const SongForApiContractSchema = t.Object(
  {
    additionalNames: t.Optional(t.Union([t.String(), t.Null()])),
    albums: t.Optional(t.Union([t.Array(AlbumContractSchema), t.Null()])),
    artistString: t.Optional(t.Union([t.String(), t.Null()])),
    artists: t.Optional(t.Union([t.Array(ArtistForSongContractSchema), t.Null()])),
    createDate: t.Optional(t.Date()),
    defaultName: t.Optional(t.Union([t.String(), t.Null()])),
    defaultNameLanguage: t.Optional(ContentLanguageSelectionSchema),
    deleted: t.Optional(t.Boolean()),
    favoritedTimes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    lengthSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    lyrics: t.Optional(t.Union([t.Array(LyricsForSongContractSchema), t.Null()])),
    mainPicture: t.Optional(EntryThumbForApiContractSchema),
    maxMilliBpm: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    mergedTo: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    minMilliBpm: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    names: t.Optional(t.Union([t.Array(LocalizedStringContractSchema), t.Null()])),
    originalVersionId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    publishDate: t.Optional(t.Union([t.Date(), t.Null()])),
    pvServices: t.Optional(PVServicesSchema),
    pvs: t.Optional(t.Union([t.Array(PVContractSchema), t.Null()])),
    ratingScore: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    releaseEvent: t.Optional(ReleaseEventForApiContractSchema),
    songType: t.Optional(SongTypeSchema),
    status: t.Optional(EntryStatusSchema),
    tags: t.Optional(t.Union([t.Array(TagUsageForApiContractSchema), t.Null()])),
    thumbUrl: t.Optional(t.Union([t.String(), t.Null()])),
    version: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    webLinks: t.Optional(t.Union([t.Array(WebLinkForApiContractSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const SongInAlbumForApiContractSchema = t.Object(
  {
    discNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    rating: t.Optional(SongVoteRatingSchema),
    song: t.Optional(SongForApiContractSchema),
    trackNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const AlbumForApiContractSchema = t.Object(
  {
    additionalNames: t.Optional(t.Union([t.String(), t.Null()])),
    artistString: t.Optional(t.Union([t.String(), t.Null()])),
    artists: t.Optional(t.Union([t.Array(ArtistForAlbumForApiContractSchema), t.Null()])),
    barcode: t.Optional(t.Union([t.String(), t.Null()])),
    catalogNumber: t.Optional(t.Union([t.String(), t.Null()])),
    createDate: t.Optional(t.Date()),
    defaultName: t.Optional(t.Union([t.String(), t.Null()])),
    defaultNameLanguage: t.Optional(ContentLanguageSelectionSchema),
    deleted: t.Optional(t.Boolean()),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    discType: t.Optional(DiscTypeSchema),
    discs: t.Optional(t.Union([t.Array(AlbumDiscPropertiesContractSchema), t.Null()])),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    identifiers: t.Optional(t.Union([t.Array(AlbumIdentifierContractSchema), t.Null()])),
    mainPicture: t.Optional(EntryThumbForApiContractSchema),
    mergedTo: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    names: t.Optional(t.Union([t.Array(LocalizedStringContractSchema), t.Null()])),
    pvs: t.Optional(t.Union([t.Array(PVContractSchema), t.Null()])),
    ratingAverage: t.Optional(t.Number({ format: 'double' })),
    ratingCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    releaseDate: t.Optional(OptionalDateTimeContractSchema),
    releaseEvent: t.Optional(ReleaseEventForApiContractSchema),
    status: t.Optional(EntryStatusSchema),
    tags: t.Optional(t.Union([t.Array(TagUsageForApiContractSchema), t.Null()])),
    tracks: t.Optional(t.Union([t.Array(SongInAlbumForApiContractSchema), t.Null()])),
    version: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    webLinks: t.Optional(t.Union([t.Array(WebLinkForApiContractSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const AlbumForApiContractPartialFindResultSchema = t.Object(
  {
    items: t.Optional(t.Union([t.Array(AlbumForApiContractSchema), t.Null()])),
    term: t.Optional(t.Union([t.String(), t.Null()])),
    totalCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const MediaTypeSchema = t.UnionEnum(['PhysicalDisc', 'DigitalDownload', 'Other'], {
  default: undefined,
})

export const PurchaseStatusSchema = t.UnionEnum(['Nothing', 'Wishlisted', 'Ordered', 'Owned'], {
  default: undefined,
})

export const AlbumForUserForApiContractSchema = t.Object(
  {
    album: t.Optional(AlbumForApiContractSchema),
    mediaType: t.Optional(MediaTypeSchema),
    purchaseStatus: t.Optional(PurchaseStatusSchema),
    rating: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    user: t.Optional(UserForApiContractSchema),
  },
  { additionalProperties: false },
)

export const AlbumForUserForApiContractPartialFindResultSchema = t.Object(
  {
    items: t.Optional(t.Union([t.Array(AlbumForUserForApiContractSchema), t.Null()])),
    term: t.Optional(t.Union([t.String(), t.Null()])),
    totalCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const AlbumOptionalFieldsSchema = t.UnionEnum(
  [
    'None',
    'AdditionalNames',
    'Artists',
    'Description',
    'Discs',
    'Identifiers',
    'MainPicture',
    'Names',
    'PVs',
    'ReleaseEvent',
    'Tags',
    'Tracks',
    'WebLinks',
  ],
  { default: undefined },
)

export const AlbumReviewContractSchema = t.Object(
  {
    albumId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    date: t.Optional(t.Date()),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    languageCode: t.Optional(t.Union([t.String(), t.Null()])),
    text: t.Optional(t.Union([t.String(), t.Null()])),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    user: t.Optional(UserForApiContractSchema),
  },
  { additionalProperties: false },
)

export const AlbumSortRuleSchema = t.UnionEnum(
  [
    'None',
    'Name',
    'ReleaseDate',
    'ReleaseDateWithNulls',
    'AdditionDate',
    'RatingAverage',
    'RatingTotal',
    'NameThenReleaseDate',
    'CollectionCount',
  ],
  { default: undefined },
)

export const ArtistAlbumParticipationStatusSchema = t.UnionEnum(
  ['Everything', 'OnlyMainAlbums', 'OnlyCollaborations'],
  { default: undefined },
)

export const ArtistLinkTypeSchema = t.UnionEnum(
  ['CharacterDesigner', 'Group', 'Illustrator', 'Manager', 'VoiceProvider'],
  { default: undefined },
)

export const ArtistForArtistForApiContractSchema = t.Object(
  { artist: t.Optional(ArtistContractSchema), linkType: t.Optional(ArtistLinkTypeSchema) },
  { additionalProperties: false },
)

export const ArtistRelationsForApiSchema = t.Object(
  {
    latestAlbums: t.Optional(t.Union([t.Array(AlbumForApiContractSchema), t.Null()])),
    latestEvents: t.Optional(t.Union([t.Array(ReleaseEventForApiContractSchema), t.Null()])),
    latestSongs: t.Optional(t.Union([t.Array(SongForApiContractSchema), t.Null()])),
    popularAlbums: t.Optional(t.Union([t.Array(AlbumForApiContractSchema), t.Null()])),
    popularSongs: t.Optional(t.Union([t.Array(SongForApiContractSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const ArtistForApiContractSchema = t.Object(
  {
    additionalNames: t.Optional(t.Union([t.String(), t.Null()])),
    artistLinks: t.Optional(t.Union([t.Array(ArtistForArtistForApiContractSchema), t.Null()])),
    artistLinksReverse: t.Optional(
      t.Union([t.Array(ArtistForArtistForApiContractSchema), t.Null()]),
    ),
    artistType: t.Optional(ArtistTypeSchema),
    baseVoicebank: t.Optional(ArtistContractSchema),
    createDate: t.Optional(t.Date()),
    defaultName: t.Optional(t.Union([t.String(), t.Null()])),
    defaultNameLanguage: t.Optional(ContentLanguageSelectionSchema),
    deleted: t.Optional(t.Boolean()),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    mainPicture: t.Optional(EntryThumbForApiContractSchema),
    mergedTo: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    names: t.Optional(t.Union([t.Array(LocalizedStringContractSchema), t.Null()])),
    pictureMime: t.Optional(t.Union([t.String(), t.Null()])),
    relations: t.Optional(ArtistRelationsForApiSchema),
    releaseDate: t.Optional(t.Union([t.Date(), t.Null()])),
    status: t.Optional(EntryStatusSchema),
    tags: t.Optional(t.Union([t.Array(TagUsageForApiContractSchema), t.Null()])),
    version: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    webLinks: t.Optional(t.Union([t.Array(WebLinkForApiContractSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const ArtistForApiContractPartialFindResultSchema = t.Object(
  {
    items: t.Optional(t.Union([t.Array(ArtistForApiContractSchema), t.Null()])),
    term: t.Optional(t.Union([t.String(), t.Null()])),
    totalCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const ArtistForUserForApiContractSchema = t.Object(
  {
    artist: t.Optional(ArtistForApiContractSchema),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const ArtistForUserForApiContractPartialFindResultSchema = t.Object(
  {
    items: t.Optional(t.Union([t.Array(ArtistForUserForApiContractSchema), t.Null()])),
    term: t.Optional(t.Union([t.String(), t.Null()])),
    totalCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const ArtistOptionalFieldsSchema = t.UnionEnum(
  [
    'None',
    'AdditionalNames',
    'ArtistLinks',
    'ArtistLinksReverse',
    'BaseVoicebank',
    'Description',
    'MainPicture',
    'Names',
    'Tags',
    'WebLinks',
  ],
  { default: undefined },
)

export const ArtistRelationsFieldsSchema = t.UnionEnum(
  ['None', 'LatestAlbums', 'LatestEvents', 'LatestSongs', 'PopularAlbums', 'PopularSongs', 'All'],
  { default: undefined },
)

export const ArtistSortRuleSchema = t.UnionEnum(
  [
    'None',
    'Name',
    'AdditionDate',
    'AdditionDateAsc',
    'ReleaseDate',
    'SongCount',
    'SongRating',
    'FollowerCount',
    'ArtistType',
  ],
  { default: undefined },
)

export const CommentForApiContractSchema = t.Object(
  {
    author: t.Optional(UserForApiContractSchema),
    authorName: t.Optional(t.Union([t.String(), t.Null()])),
    created: t.Optional(t.Date()),
    entry: t.Optional(EntryForApiContractSchema),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    message: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const CommentForApiContractPartialFindResultSchema = t.Object(
  {
    items: t.Optional(t.Union([t.Array(CommentForApiContractSchema), t.Null()])),
    term: t.Optional(t.Union([t.String(), t.Null()])),
    totalCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const CommentOptionalFieldsSchema = t.UnionEnum(['None', 'Entry'], { default: undefined })

export const CommentSortRuleSchema = t.UnionEnum(['CreateDateDescending', 'CreateDate'], {
  default: undefined,
})

export const ContentLanguagePreferenceSchema = t.UnionEnum(
  ['Default', 'Japanese', 'Romaji', 'English'],
  { default: undefined },
)

export const UserReportTypeSchema = t.UnionEnum(
  ['MaliciousIP', 'Spamming', 'RemovePermissions', 'Other'],
  { default: undefined },
)

export const CreateReportModelSchema = t.Object(
  {
    reason: t.Optional(t.Union([t.String(), t.Null()])),
    reportType: t.Optional(UserReportTypeSchema),
  },
  { additionalProperties: false },
)

export const DiscussionFolderContractSchema = t.Object(
  {
    description: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    lastTopicAuthor: t.Optional(UserForApiContractSchema),
    lastTopicDate: t.Optional(t.Union([t.Date(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    topicCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const DiscussionFolderOptionalFieldsSchema = t.UnionEnum(
  ['None', 'LastTopic', 'TopicCount'],
  { default: undefined },
)

export const DiscussionTopicContractSchema = t.Object(
  {
    author: t.Optional(UserForApiContractSchema),
    commentCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    comments: t.Optional(t.Union([t.Array(CommentForApiContractSchema), t.Null()])),
    content: t.Optional(t.Union([t.String(), t.Null()])),
    created: t.Optional(t.Date()),
    folderId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    lastComment: t.Optional(CommentForApiContractSchema),
    locked: t.Optional(t.Boolean()),
    name: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const DiscussionTopicContractPartialFindResultSchema = t.Object(
  {
    items: t.Optional(t.Union([t.Array(DiscussionTopicContractSchema), t.Null()])),
    term: t.Optional(t.Union([t.String(), t.Null()])),
    totalCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const DiscussionTopicOptionalFieldsSchema = t.UnionEnum(
  ['None', 'Comments', 'CommentCount', 'Content', 'LastComment', 'All'],
  { default: undefined },
)

export const DiscussionTopicSortRuleSchema = t.UnionEnum(
  ['None', 'Name', 'DateCreated', 'LastCommentDate'],
  { default: undefined },
)

export const DistanceUnitSchema = t.UnionEnum(['Kilometers', 'Miles'], { default: undefined })

export const EnglishTranslatedStringContractSchema = t.Object(
  {
    english: t.Optional(t.Union([t.String(), t.Null()])),
    original: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const EntryEditDataContractSchema = t.Object(
  {
    time: t.Optional(t.Date()),
    userId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    userName: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const EntryForApiContractPartialFindResultSchema = t.Object(
  {
    items: t.Optional(t.Union([t.Array(EntryForApiContractSchema), t.Null()])),
    term: t.Optional(t.Union([t.String(), t.Null()])),
    totalCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const EntryOptionalFieldsSchema = t.UnionEnum(
  ['None', 'AdditionalNames', 'Description', 'MainPicture', 'Names', 'PVs', 'Tags', 'WebLinks'],
  { default: undefined },
)

export const EntrySortRuleSchema = t.UnionEnum(['None', 'Name', 'AdditionDate', 'ActivityDate'], {
  default: undefined,
})

export const EntryTypesSchema = t.UnionEnum(
  [
    'Nothing',
    'Album',
    'Artist',
    'DiscussionTopic',
    'PV',
    'ReleaseEvent',
    'ReleaseEventSeries',
    'Song',
    'SongList',
    'Tag',
    'User',
    'Venue',
  ],
  { default: undefined },
)

export const EventReportTypeSchema = t.UnionEnum(
  ['InvalidInfo', 'Duplicate', 'Inappropriate', 'Other'],
  { default: undefined },
)

export const EventSortRuleSchema = t.UnionEnum(
  ['None', 'Name', 'Date', 'AdditionDate', 'SeriesName', 'VenueName'],
  { default: undefined },
)

export const LocalizedStringWithIdContractSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    language: t.Optional(ContentLanguageSelectionSchema),
    value: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const LogicalGroupingSchema = t.UnionEnum(['And', 'Or'], { default: undefined })

export const NameMatchModeSchema = t.UnionEnum(
  ['Auto', 'Partial', 'StartsWith', 'Exact', 'Words'],
  { default: undefined },
)

export const SongContractSchema = t.Object(
  {
    additionalNames: t.Optional(t.Union([t.String(), t.Null()])),
    artistString: t.Optional(t.Union([t.String(), t.Null()])),
    createDate: t.Optional(t.Date()),
    deleted: t.Optional(t.Boolean()),
    favoritedTimes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    lengthSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    nicoId: t.Optional(t.Union([t.String(), t.Null()])),
    publishDate: t.Optional(t.Union([t.Date(), t.Null()])),
    pvServices: t.Optional(PVServicesSchema),
    ratingScore: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    songType: t.Optional(SongTypeSchema),
    status: t.Optional(EntryStatusSchema),
    thumbUrl: t.Optional(t.Union([t.String(), t.Null()])),
    version: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const PVForSongContractSchema = t.Object(
  {
    author: t.Optional(t.Union([t.String(), t.Null()])),
    createdBy: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    disabled: t.Optional(t.Boolean()),
    extendedMetadata: t.Optional(PVExtendedMetadataSchema),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    length: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    publishDate: t.Optional(t.Union([t.Date(), t.Null()])),
    pvId: t.Optional(t.Union([t.String(), t.Null()])),
    pvType: t.Optional(PVTypeSchema),
    service: t.Optional(PVServiceSchema),
    song: t.Optional(SongContractSchema),
    thumbUrl: t.Optional(t.Union([t.String(), t.Null()])),
    url: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const PVForSongContractPartialFindResultSchema = t.Object(
  {
    items: t.Optional(t.Union([t.Array(PVForSongContractSchema), t.Null()])),
    term: t.Optional(t.Union([t.String(), t.Null()])),
    totalCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const PurchaseStatusesSchema = t.UnionEnum(
  ['Nothing', 'Wishlisted', 'Ordered', 'Owned', 'All'],
  { default: undefined },
)

export const RatedSongForUserForApiContractSchema = t.Object(
  {
    date: t.Optional(t.Date()),
    rating: t.Optional(SongVoteRatingSchema),
    song: t.Optional(SongForApiContractSchema),
    user: t.Optional(UserForApiContractSchema),
  },
  { additionalProperties: false },
)

export const RatedSongForUserForApiContractPartialFindResultSchema = t.Object(
  {
    items: t.Optional(t.Union([t.Array(RatedSongForUserForApiContractSchema), t.Null()])),
    term: t.Optional(t.Union([t.String(), t.Null()])),
    totalCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const RatedSongForUserSortRuleSchema = t.UnionEnum(
  ['None', 'Name', 'AdditionDate', 'PublishDate', 'FavoritedTimes', 'RatingScore', 'RatingDate'],
  { default: undefined },
)

export const RelatedSongsContractSchema = t.Object(
  {
    artistMatches: t.Optional(t.Union([t.Array(SongForApiContractSchema), t.Null()])),
    likeMatches: t.Optional(t.Union([t.Array(SongForApiContractSchema), t.Null()])),
    tagMatches: t.Optional(t.Union([t.Array(SongForApiContractSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const ReleaseEventForApiContractPartialFindResultSchema = t.Object(
  {
    items: t.Optional(t.Union([t.Array(ReleaseEventForApiContractSchema), t.Null()])),
    term: t.Optional(t.Union([t.String(), t.Null()])),
    totalCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const ReleaseEventOptionalFieldsSchema = t.UnionEnum(
  [
    'None',
    'AdditionalNames',
    'Artists',
    'Description',
    'MainPicture',
    'Names',
    'Series',
    'SongList',
    'Tags',
    'Venue',
    'WebLinks',
    'PVs',
  ],
  { default: undefined },
)

export const ReleaseEventSeriesForApiContractSchema = t.Object(
  {
    additionalNames: t.Optional(t.Union([t.String(), t.Null()])),
    category: t.Optional(EventCategorySchema),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    events: t.Optional(t.Union([t.Array(ReleaseEventForApiContractSchema), t.Null()])),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    mainPicture: t.Optional(EntryThumbForApiContractSchema),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    names: t.Optional(t.Union([t.Array(LocalizedStringContractSchema), t.Null()])),
    status: t.Optional(EntryStatusSchema),
    urlSlug: t.Optional(t.Union([t.String(), t.Null()])),
    version: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    webLinks: t.Optional(t.Union([t.Array(WebLinkForApiContractSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const ReleaseEventSeriesForApiContractPartialFindResultSchema = t.Object(
  {
    items: t.Optional(t.Union([t.Array(ReleaseEventSeriesForApiContractSchema), t.Null()])),
    term: t.Optional(t.Union([t.String(), t.Null()])),
    totalCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const ReleaseEventSeriesForEditForApiContractSchema = t.Object(
  {
    category: t.Optional(EventCategorySchema),
    defaultNameLanguage: t.Optional(ContentLanguageSelectionSchema),
    deleted: t.Optional(t.Boolean()),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    mainPicture: t.Optional(EntryThumbForApiContractSchema),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    names: t.Optional(t.Union([t.Array(LocalizedStringWithIdContractSchema), t.Null()])),
    status: t.Optional(EntryStatusSchema),
    webLinks: t.Optional(t.Union([t.Array(WebLinkForApiContractSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const ReleaseEventSeriesOptionalFieldsSchema = t.UnionEnum(
  ['None', 'AdditionalNames', 'Description', 'Events', 'MainPicture', 'Names', 'WebLinks'],
  { default: undefined },
)

export const SongForApiContractPartialFindResultSchema = t.Object(
  {
    items: t.Optional(t.Union([t.Array(SongForApiContractSchema), t.Null()])),
    term: t.Optional(t.Union([t.String(), t.Null()])),
    totalCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const SongInListEditContractSchema = t.Object(
  {
    notes: t.Optional(t.Union([t.String(), t.Null()])),
    order: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    song: t.Optional(SongForApiContractSchema),
    songInListId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const SongInListForApiContractSchema = t.Object(
  {
    notes: t.Optional(t.Union([t.String(), t.Null()])),
    order: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    song: t.Optional(SongForApiContractSchema),
  },
  { additionalProperties: false },
)

export const SongInListForApiContractPartialFindResultSchema = t.Object(
  {
    items: t.Optional(t.Union([t.Array(SongInListForApiContractSchema), t.Null()])),
    term: t.Optional(t.Union([t.String(), t.Null()])),
    totalCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const SongListForApiContractSchema = t.Object(
  {
    author: t.Optional(UserForApiContractSchema),
    deleted: t.Optional(t.Boolean()),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    eventDate: t.Optional(t.Union([t.Date(), t.Null()])),
    events: t.Optional(t.Union([t.Array(ReleaseEventForApiContractSchema), t.Null()])),
    featuredCategory: t.Optional(SongListFeaturedCategorySchema),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    latestComments: t.Optional(t.Union([t.Array(CommentForApiContractSchema), t.Null()])),
    mainPicture: t.Optional(EntryThumbForApiContractSchema),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    status: t.Optional(EntryStatusSchema),
    tags: t.Optional(t.Union([t.Array(TagUsageForApiContractSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const SongListForApiContractPartialFindResultSchema = t.Object(
  {
    items: t.Optional(t.Union([t.Array(SongListForApiContractSchema), t.Null()])),
    term: t.Optional(t.Union([t.String(), t.Null()])),
    totalCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const SongListForEditForApiContractSchema = t.Object(
  {
    deleted: t.Optional(t.Boolean()),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    eventDate: t.Optional(t.Union([t.Date(), t.Null()])),
    featuredCategory: t.Optional(SongListFeaturedCategorySchema),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    mainPicture: t.Optional(EntryThumbForApiContractSchema),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    songLinks: t.Optional(t.Union([t.Array(SongInListEditContractSchema), t.Null()])),
    status: t.Optional(EntryStatusSchema),
    updateNotes: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const SongListOptionalFieldsSchema = t.UnionEnum(
  ['None', 'Description', 'Events', 'MainPicture', 'Tags'],
  { default: undefined },
)

export const SongListSortRuleSchema = t.UnionEnum(['None', 'Name', 'Date', 'CreateDate'], {
  default: undefined,
})

export const SongOptionalFieldsSchema = t.UnionEnum(
  [
    'None',
    'AdditionalNames',
    'Albums',
    'Artists',
    'Lyrics',
    'MainPicture',
    'Names',
    'PVs',
    'ReleaseEvent',
    'Tags',
    'ThumbUrl',
    'WebLinks',
    'Bpm',
  ],
  { default: undefined },
)

export const SongRatingContractSchema = t.Object(
  { rating: t.Optional(SongVoteRatingSchema) },
  { additionalProperties: false },
)

export const SongSortRuleSchema = t.UnionEnum(
  [
    'None',
    'Name',
    'AdditionDate',
    'PublishDate',
    'FavoritedTimes',
    'RatingScore',
    'TagUsageCount',
    'SongType',
  ],
  { default: undefined },
)

export const SongVocalistSelectionSchema = t.UnionEnum(['Nothing', 'Vocaloid', 'UTAU', 'Other'], {
  default: undefined,
})

export const SortDirectionSchema = t.UnionEnum(['Ascending', 'Descending'], { default: undefined })

export const TagForApiContractSchema = t.Object(
  {
    additionalNames: t.Optional(t.Union([t.String(), t.Null()])),
    aliasedTo: t.Optional(TagBaseContractSchema),
    categoryName: t.Optional(t.Union([t.String(), t.Null()])),
    createDate: t.Optional(t.Date()),
    defaultNameLanguage: t.Optional(ContentLanguageSelectionSchema),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    mainPicture: t.Optional(EntryThumbForApiContractSchema),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    names: t.Optional(t.Union([t.Array(LocalizedStringWithIdContractSchema), t.Null()])),
    parent: t.Optional(TagBaseContractSchema),
    relatedTags: t.Optional(t.Union([t.Array(TagBaseContractSchema), t.Null()])),
    status: t.Optional(EntryStatusSchema),
    targets: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    translatedDescription: t.Optional(EnglishTranslatedStringContractSchema),
    urlSlug: t.Optional(t.Union([t.String(), t.Null()])),
    usageCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    version: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    webLinks: t.Optional(t.Union([t.Array(WebLinkForApiContractSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const TagForApiContractPartialFindResultSchema = t.Object(
  {
    items: t.Optional(t.Union([t.Array(TagForApiContractSchema), t.Null()])),
    term: t.Optional(t.Union([t.String(), t.Null()])),
    totalCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const TagOptionalFieldsSchema = t.UnionEnum(
  [
    'None',
    'AdditionalNames',
    'AliasedTo',
    'Description',
    'MainPicture',
    'Names',
    'Parent',
    'RelatedTags',
    'TranslatedDescription',
    'WebLinks',
  ],
  { default: undefined },
)

export const TagReportTypeSchema = t.UnionEnum(
  ['InvalidInfo', 'Duplicate', 'Inappropriate', 'Other'],
  { default: undefined },
)

export const TagSortRuleSchema = t.UnionEnum(['Nothing', 'Name', 'AdditionDate', 'UsageCount'], {
  default: undefined,
})

export const TagTargetTypesSchema = t.UnionEnum(
  [
    'Nothing',
    'Album',
    'Artist',
    'AlbumArtist',
    'Event',
    'Song',
    'AlbumSong',
    'ArtistSong',
    'SongList',
    'All',
  ],
  { default: undefined },
)

export const TopSongsDateFilterTypeSchema = t.UnionEnum(
  ['CreateDate', 'PublishDate', 'Popularity'],
  { default: undefined },
)

export const UserEventRelationshipTypeSchema = t.UnionEnum(['Interested', 'Attending'], {
  default: undefined,
})

export const UserForApiContractPartialFindResultSchema = t.Object(
  {
    items: t.Optional(t.Union([t.Array(UserForApiContractSchema), t.Null()])),
    term: t.Optional(t.Union([t.String(), t.Null()])),
    totalCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const UserInboxTypeSchema = t.UnionEnum(['Nothing', 'Received', 'Sent', 'Notifications'], {
  default: undefined,
})

export const UserMessageContractSchema = t.Object(
  {
    body: t.Optional(t.Union([t.String(), t.Null()])),
    createdFormatted: t.Optional(t.Union([t.String(), t.Null()])),
    highPriority: t.Optional(t.Boolean()),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    inbox: t.Optional(UserInboxTypeSchema),
    read: t.Optional(t.Boolean()),
    receiver: t.Optional(UserForApiContractSchema),
    sender: t.Optional(UserForApiContractSchema),
    subject: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const UserMessageContractPartialFindResultSchema = t.Object(
  {
    items: t.Optional(t.Union([t.Array(UserMessageContractSchema), t.Null()])),
    term: t.Optional(t.Union([t.String(), t.Null()])),
    totalCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const UserOptionalFieldsSchema = t.UnionEnum(
  ['None', 'KnownLanguages', 'MainPicture', 'OldUsernames'],
  { default: undefined },
)

export const UserSortRuleSchema = t.UnionEnum(['RegisterDate', 'Name', 'Group'], {
  default: undefined,
})

export const VenueForApiContractPartialFindResultSchema = t.Object(
  {
    items: t.Optional(t.Union([t.Array(VenueForApiContractSchema), t.Null()])),
    term: t.Optional(t.Union([t.String(), t.Null()])),
    totalCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const VenueOptionalFieldsSchema = t.UnionEnum(
  ['None', 'AdditionalNames', 'Description', 'Events', 'Names', 'WebLinks'],
  { default: undefined },
)

export const VenueReportTypeSchema = t.UnionEnum(
  ['InvalidInfo', 'Duplicate', 'Inappropriate', 'Other'],
  { default: undefined },
)

export const VenueSortRuleSchema = t.UnionEnum(['None', 'Name', 'Distance'], { default: undefined })
