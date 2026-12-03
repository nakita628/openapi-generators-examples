import { Type, type Static } from 'typebox'

export const UserGroupIdSchema = Type.Union([
  Type.Literal('Nothing'),
  Type.Literal('Limited'),
  Type.Literal('Regular'),
  Type.Literal('Trusted'),
  Type.Literal('Moderator'),
  Type.Literal('Admin'),
])

export type UserGroupId = Static<typeof UserGroupIdSchema>

export const UserLanguageProficiencySchema = Type.Union([
  Type.Literal('Nothing'),
  Type.Literal('Basics'),
  Type.Literal('Intermediate'),
  Type.Literal('Advanced'),
  Type.Literal('Native'),
])

export type UserLanguageProficiency = Static<typeof UserLanguageProficiencySchema>

export const UserKnownLanguageContractSchema = Type.Object(
  {
    cultureCode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    proficiency: Type.Optional(UserLanguageProficiencySchema),
  },
  { additionalProperties: false },
)

export type UserKnownLanguageContract = Static<typeof UserKnownLanguageContractSchema>

export const EntryThumbForApiContractSchema = Type.Object(
  {
    mime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    urlOriginal: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    urlSmallThumb: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    urlThumb: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    urlTinyThumb: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { additionalProperties: false },
)

export type EntryThumbForApiContract = Static<typeof EntryThumbForApiContractSchema>

export const OldUsernameContractSchema = Type.Object(
  {
    date: Type.Optional(Type.String({ format: 'date-time' })),
    oldName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { additionalProperties: false },
)

export type OldUsernameContract = Static<typeof OldUsernameContractSchema>

export const UserForApiContractSchema = Type.Object(
  {
    active: Type.Optional(Type.Boolean()),
    groupId: Type.Optional(UserGroupIdSchema),
    id: Type.Optional(Type.Integer()),
    knownLanguages: Type.Optional(
      Type.Union([Type.Array(UserKnownLanguageContractSchema), Type.Null()]),
    ),
    mainPicture: Type.Optional(EntryThumbForApiContractSchema),
    memberSince: Type.Optional(Type.String({ format: 'date-time' })),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    oldUsernames: Type.Optional(Type.Union([Type.Array(OldUsernameContractSchema), Type.Null()])),
    verifiedArtist: Type.Optional(Type.Boolean()),
  },
  { additionalProperties: false },
)

export type UserForApiContract = Static<typeof UserForApiContractSchema>

export const EntryStatusSchema = Type.Union([
  Type.Literal('Draft'),
  Type.Literal('Finished'),
  Type.Literal('Approved'),
  Type.Literal('Locked'),
])

export type EntryStatus = Static<typeof EntryStatusSchema>

export const ArchivedObjectVersionForApiContractSchema = Type.Object(
  {
    agentName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    anythingChanged: Type.Optional(Type.Boolean()),
    author: Type.Optional(UserForApiContractSchema),
    changedFields: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    created: Type.Optional(Type.String({ format: 'date-time' })),
    hidden: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.Integer()),
    isSnapshot: Type.Optional(Type.Boolean()),
    notes: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    reason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    status: Type.Optional(EntryStatusSchema),
    version: Type.Optional(Type.Integer()),
  },
  { additionalProperties: false },
)

export type ArchivedObjectVersionForApiContract = Static<
  typeof ArchivedObjectVersionForApiContractSchema
>

export const EntryEditEventSchema = Type.Union([
  Type.Literal('Created'),
  Type.Literal('Updated'),
  Type.Literal('Deleted'),
  Type.Literal('Restored'),
])

export type EntryEditEvent = Static<typeof EntryEditEventSchema>

export const ArtistTypeSchema = Type.Union([
  Type.Literal('Unknown'),
  Type.Literal('Circle'),
  Type.Literal('Label'),
  Type.Literal('Producer'),
  Type.Literal('Animator'),
  Type.Literal('Illustrator'),
  Type.Literal('Lyricist'),
  Type.Literal('Vocaloid'),
  Type.Literal('UTAU'),
  Type.Literal('CeVIO'),
  Type.Literal('OtherVoiceSynthesizer'),
  Type.Literal('OtherVocalist'),
  Type.Literal('OtherGroup'),
  Type.Literal('OtherIndividual'),
  Type.Literal('Utaite'),
  Type.Literal('Band'),
  Type.Literal('Vocalist'),
  Type.Literal('Character'),
  Type.Literal('SynthesizerV'),
  Type.Literal('CoverArtist'),
])

export type ArtistType = Static<typeof ArtistTypeSchema>

export const ContentLanguageSelectionSchema = Type.Union([
  Type.Literal('Unspecified'),
  Type.Literal('Japanese'),
  Type.Literal('Romaji'),
  Type.Literal('English'),
])

export type ContentLanguageSelection = Static<typeof ContentLanguageSelectionSchema>

export const DiscTypeSchema = Type.Union([
  Type.Literal('Unknown'),
  Type.Literal('Album'),
  Type.Literal('Single'),
  Type.Literal('EP'),
  Type.Literal('SplitAlbum'),
  Type.Literal('Compilation'),
  Type.Literal('Video'),
  Type.Literal('Artbook'),
  Type.Literal('Game'),
  Type.Literal('Fanmade'),
  Type.Literal('Instrumental'),
  Type.Literal('Other'),
])

export type DiscType = Static<typeof DiscTypeSchema>

export const EntryTypeSchema = Type.Union([
  Type.Literal('Undefined'),
  Type.Literal('Album'),
  Type.Literal('Artist'),
  Type.Literal('DiscussionTopic'),
  Type.Literal('PV'),
  Type.Literal('ReleaseEvent'),
  Type.Literal('ReleaseEventSeries'),
  Type.Literal('Song'),
  Type.Literal('SongList'),
  Type.Literal('Tag'),
  Type.Literal('User'),
  Type.Literal('Venue'),
])

export type EntryType = Static<typeof EntryTypeSchema>

export const EventCategorySchema = Type.Union([
  Type.Literal('Unspecified'),
  Type.Literal('AlbumRelease'),
  Type.Literal('Anniversary'),
  Type.Literal('Club'),
  Type.Literal('Concert'),
  Type.Literal('Contest'),
  Type.Literal('Convention'),
  Type.Literal('Other'),
  Type.Literal('Festival'),
])

export type EventCategory = Static<typeof EventCategorySchema>

export const LocalizedStringContractSchema = Type.Object(
  {
    language: Type.Optional(ContentLanguageSelectionSchema),
    value: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { additionalProperties: false },
)

export type LocalizedStringContract = Static<typeof LocalizedStringContractSchema>

export const PVExtendedMetadataSchema = Type.Object(
  { json: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
  { additionalProperties: false },
)

export type PVExtendedMetadata = Static<typeof PVExtendedMetadataSchema>

export const PVTypeSchema = Type.Union([
  Type.Literal('Original'),
  Type.Literal('Reprint'),
  Type.Literal('Other'),
])

export type PVType = Static<typeof PVTypeSchema>

export const PVServiceSchema = Type.Union([
  Type.Literal('NicoNicoDouga'),
  Type.Literal('Youtube'),
  Type.Literal('SoundCloud'),
  Type.Literal('Vimeo'),
  Type.Literal('Piapro'),
  Type.Literal('Bilibili'),
  Type.Literal('File'),
  Type.Literal('LocalFile'),
  Type.Literal('Creofuga'),
  Type.Literal('Bandcamp'),
])

export type PVService = Static<typeof PVServiceSchema>

export const PVContractSchema = Type.Object(
  {
    author: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    createdBy: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    disabled: Type.Optional(Type.Boolean()),
    extendedMetadata: Type.Optional(PVExtendedMetadataSchema),
    id: Type.Optional(Type.Integer()),
    length: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    publishDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    pvId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    pvType: Type.Optional(PVTypeSchema),
    service: Type.Optional(PVServiceSchema),
    thumbUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { additionalProperties: false },
)

export type PVContract = Static<typeof PVContractSchema>

export const SongListFeaturedCategorySchema = Type.Union([
  Type.Literal('Nothing'),
  Type.Literal('Concerts'),
  Type.Literal('VocaloidRanking'),
  Type.Literal('Pools'),
  Type.Literal('Other'),
])

export type SongListFeaturedCategory = Static<typeof SongListFeaturedCategorySchema>

export const SongTypeSchema = Type.Union([
  Type.Literal('Unspecified'),
  Type.Literal('Original'),
  Type.Literal('Remaster'),
  Type.Literal('Remix'),
  Type.Literal('Cover'),
  Type.Literal('Arrangement'),
  Type.Literal('Instrumental'),
  Type.Literal('Mashup'),
  Type.Literal('MusicPV'),
  Type.Literal('DramaPV'),
  Type.Literal('Live'),
  Type.Literal('Illustration'),
  Type.Literal('Other'),
])

export type SongType = Static<typeof SongTypeSchema>

export const TagBaseContractSchema = Type.Object(
  {
    additionalNames: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    categoryName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    urlSlug: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { additionalProperties: false },
)

export type TagBaseContract = Static<typeof TagBaseContractSchema>

export const TagUsageForApiContractSchema = Type.Object(
  { count: Type.Optional(Type.Integer()), tag: Type.Optional(TagBaseContractSchema) },
  { additionalProperties: false },
)

export type TagUsageForApiContract = Static<typeof TagUsageForApiContractSchema>

export const WebLinkCategorySchema = Type.Union([
  Type.Literal('Official'),
  Type.Literal('Commercial'),
  Type.Literal('Reference'),
  Type.Literal('Other'),
])

export type WebLinkCategory = Static<typeof WebLinkCategorySchema>

export const ArchivedWebLinkContractSchema = Type.Object(
  {
    category: Type.Optional(WebLinkCategorySchema),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    disabled: Type.Optional(Type.Boolean()),
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { additionalProperties: false },
)

export type ArchivedWebLinkContract = Static<typeof ArchivedWebLinkContractSchema>

export const EntryForApiContractSchema = Type.Object(
  {
    activityDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    additionalNames: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    artistString: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    artistType: Type.Optional(ArtistTypeSchema),
    createDate: Type.Optional(Type.String({ format: 'date-time' })),
    defaultName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    defaultNameLanguage: Type.Optional(ContentLanguageSelectionSchema),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    discType: Type.Optional(DiscTypeSchema),
    entryType: Type.Optional(EntryTypeSchema),
    eventCategory: Type.Optional(EventCategorySchema),
    id: Type.Optional(Type.Integer()),
    mainPicture: Type.Optional(EntryThumbForApiContractSchema),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    names: Type.Optional(Type.Union([Type.Array(LocalizedStringContractSchema), Type.Null()])),
    pvs: Type.Optional(Type.Union([Type.Array(PVContractSchema), Type.Null()])),
    releaseEventSeriesName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    songListFeaturedCategory: Type.Optional(SongListFeaturedCategorySchema),
    songType: Type.Optional(SongTypeSchema),
    status: Type.Optional(EntryStatusSchema),
    tagCategoryName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tags: Type.Optional(Type.Union([Type.Array(TagUsageForApiContractSchema), Type.Null()])),
    urlSlug: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    version: Type.Optional(Type.Integer()),
    webLinks: Type.Optional(Type.Union([Type.Array(ArchivedWebLinkContractSchema), Type.Null()])),
  },
  { additionalProperties: false },
)

export type EntryForApiContract = Static<typeof EntryForApiContractSchema>

export const ActivityEntryForApiContractSchema = Type.Object(
  {
    archivedVersion: Type.Optional(ArchivedObjectVersionForApiContractSchema),
    author: Type.Optional(UserForApiContractSchema),
    createDate: Type.Optional(Type.String({ format: 'date-time' })),
    editEvent: Type.Optional(EntryEditEventSchema),
    entry: Type.Optional(EntryForApiContractSchema),
  },
  { additionalProperties: false },
)

export type ActivityEntryForApiContract = Static<typeof ActivityEntryForApiContractSchema>

export const ActivityEntryForApiContractPartialFindResultSchema = Type.Object(
  {
    items: Type.Optional(Type.Union([Type.Array(ActivityEntryForApiContractSchema), Type.Null()])),
    term: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    totalCount: Type.Optional(Type.Integer()),
  },
  { additionalProperties: false },
)

export type ActivityEntryForApiContractPartialFindResult = Static<
  typeof ActivityEntryForApiContractPartialFindResultSchema
>

export const ActivityEntryOptionalFieldsSchema = Type.Union([
  Type.Literal('None'),
  Type.Literal('ArchivedVersion'),
  Type.Literal('Entry'),
])

export type ActivityEntryOptionalFields = Static<typeof ActivityEntryOptionalFieldsSchema>

export const ActivityEntrySortRuleSchema = Type.Union([
  Type.Literal('CreateDateDescending'),
  Type.Literal('CreateDate'),
])

export type ActivityEntrySortRule = Static<typeof ActivityEntrySortRuleSchema>

export const AdvancedFilterTypeSchema = Type.Union([
  Type.Literal('Nothing'),
  Type.Literal('ArtistType'),
  Type.Literal('WebLink'),
  Type.Literal('HasUserAccount'),
  Type.Literal('RootVoicebank'),
  Type.Literal('VoiceProvider'),
  Type.Literal('HasStoreLink'),
  Type.Literal('HasTracks'),
  Type.Literal('NoCoverPicture'),
  Type.Literal('HasAlbum'),
  Type.Literal('HasOriginalMedia'),
  Type.Literal('HasMedia'),
  Type.Literal('HasMultipleVoicebanks'),
  Type.Literal('HasPublishDate'),
  Type.Literal('Lyrics'),
  Type.Literal('LyricsContent'),
])

export type AdvancedFilterType = Static<typeof AdvancedFilterTypeSchema>

export const AdvancedSearchFilterParamsSchema = Type.Object(
  {
    filterType: Type.Optional(AdvancedFilterTypeSchema),
    negate: Type.Optional(Type.Boolean()),
    param: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { additionalProperties: false },
)

export type AdvancedSearchFilterParams = Static<typeof AdvancedSearchFilterParamsSchema>

export const OptionalDateTimeContractSchema = Type.Object(
  {
    day: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    formatted: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    isEmpty: Type.Optional(Type.Boolean()),
    month: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    year: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { additionalProperties: false },
)

export type OptionalDateTimeContract = Static<typeof OptionalDateTimeContractSchema>

export const ArtistContractSchema = Type.Object(
  {
    additionalNames: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    artistType: Type.Optional(ArtistTypeSchema),
    deleted: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    pictureMime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    releaseDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    status: Type.Optional(EntryStatusSchema),
    version: Type.Optional(Type.Integer()),
  },
  { additionalProperties: false },
)

export type ArtistContract = Static<typeof ArtistContractSchema>

export const ArtistEventRolesSchema = Type.Union([
  Type.Literal('Default'),
  Type.Literal('Dancer'),
  Type.Literal('DJ'),
  Type.Literal('Instrumentalist'),
  Type.Literal('Organizer'),
  Type.Literal('Promoter'),
  Type.Literal('VJ'),
  Type.Literal('Vocalist'),
  Type.Literal('VoiceManipulator'),
  Type.Literal('OtherPerformer'),
  Type.Literal('Other'),
])

export type ArtistEventRoles = Static<typeof ArtistEventRolesSchema>

export const ArtistForEventContractSchema = Type.Object(
  {
    artist: Type.Optional(ArtistContractSchema),
    effectiveRoles: Type.Optional(ArtistEventRolesSchema),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    roles: Type.Optional(ArtistEventRolesSchema),
  },
  { additionalProperties: false },
)

export type ArtistForEventContract = Static<typeof ArtistForEventContractSchema>

export const WebLinkContractSchema = Type.Object(
  {
    category: Type.Optional(WebLinkCategorySchema),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    descriptionOrUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    disabled: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.Integer()),
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { additionalProperties: false },
)

export type WebLinkContract = Static<typeof WebLinkContractSchema>

export const ReleaseEventSeriesContractSchema = Type.Object(
  {
    additionalNames: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    category: Type.Optional(EventCategorySchema),
    deleted: Type.Optional(Type.Boolean()),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    pictureMime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    status: Type.Optional(EntryStatusSchema),
    urlSlug: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    version: Type.Optional(Type.Integer()),
    webLinks: Type.Optional(Type.Union([Type.Array(WebLinkContractSchema), Type.Null()])),
  },
  { additionalProperties: false },
)

export type ReleaseEventSeriesContract = Static<typeof ReleaseEventSeriesContractSchema>

export const SongListBaseContractSchema = Type.Object(
  {
    featuredCategory: Type.Optional(SongListFeaturedCategorySchema),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { additionalProperties: false },
)

export type SongListBaseContract = Static<typeof SongListBaseContractSchema>

export const OptionalGeoPointContractSchema = Type.Object(
  {
    formatted: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    hasValue: Type.Optional(Type.Boolean()),
    latitude: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    longitude: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
  },
  { additionalProperties: false },
)

export type OptionalGeoPointContract = Static<typeof OptionalGeoPointContractSchema>

export const VenueContractSchema = Type.Object(
  {
    additionalNames: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    address: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    addressCountryCode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    coordinates: Type.Optional(OptionalGeoPointContractSchema),
    deleted: Type.Optional(Type.Boolean()),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    status: Type.Optional(EntryStatusSchema),
    version: Type.Optional(Type.Integer()),
    webLinks: Type.Optional(Type.Union([Type.Array(WebLinkContractSchema), Type.Null()])),
  },
  { additionalProperties: false },
)

export type VenueContract = Static<typeof VenueContractSchema>

export const ReleaseEventContractSchema = Type.Object(
  {
    additionalNames: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    category: Type.Optional(EventCategorySchema),
    customName: Type.Optional(Type.Boolean()),
    date: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    deleted: Type.Optional(Type.Boolean()),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    endDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    hasVenueOrVenueName: Type.Optional(Type.Boolean({ readOnly: true })),
    id: Type.Optional(Type.Integer()),
    inheritedCategory: Type.Optional(EventCategorySchema),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    pictureMime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    series: Type.Optional(ReleaseEventSeriesContractSchema),
    songList: Type.Optional(SongListBaseContractSchema),
    status: Type.Optional(EntryStatusSchema),
    urlSlug: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    venue: Type.Optional(VenueContractSchema),
    venueName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    version: Type.Optional(Type.Integer()),
  },
  { additionalProperties: false },
)

export type ReleaseEventContract = Static<typeof ReleaseEventContractSchema>

export const WebLinkForApiContractSchema = Type.Object(
  {
    category: Type.Optional(WebLinkCategorySchema),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    descriptionOrUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    disabled: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.Integer()),
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { additionalProperties: false },
)

export type WebLinkForApiContract = Static<typeof WebLinkForApiContractSchema>

export const VenueForApiContractSchema = Type.Object(
  {
    additionalNames: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    address: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    addressCountryCode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    coordinates: Type.Optional(OptionalGeoPointContractSchema),
    deleted: Type.Optional(Type.Boolean()),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    events: Type.Optional(Type.Union([Type.Array(ReleaseEventContractSchema), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    names: Type.Optional(Type.Union([Type.Array(LocalizedStringContractSchema), Type.Null()])),
    status: Type.Optional(EntryStatusSchema),
    version: Type.Optional(Type.Integer()),
    webLinks: Type.Optional(Type.Union([Type.Array(WebLinkForApiContractSchema), Type.Null()])),
  },
  { additionalProperties: false },
)

export type VenueForApiContract = Static<typeof VenueForApiContractSchema>

export const ReleaseEventForApiContractSchema = Type.Object(
  {
    additionalNames: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    artists: Type.Optional(Type.Union([Type.Array(ArtistForEventContractSchema), Type.Null()])),
    category: Type.Optional(EventCategorySchema),
    date: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    endDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    mainPicture: Type.Optional(EntryThumbForApiContractSchema),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    names: Type.Optional(Type.Union([Type.Array(LocalizedStringContractSchema), Type.Null()])),
    pvs: Type.Optional(Type.Union([Type.Array(PVContractSchema), Type.Null()])),
    series: Type.Optional(ReleaseEventSeriesContractSchema),
    seriesId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    seriesNumber: Type.Optional(Type.Integer()),
    seriesSuffix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    songList: Type.Optional(SongListBaseContractSchema),
    status: Type.Optional(EntryStatusSchema),
    tags: Type.Optional(Type.Union([Type.Array(TagUsageForApiContractSchema), Type.Null()])),
    urlSlug: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    venue: Type.Optional(VenueForApiContractSchema),
    venueName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    version: Type.Optional(Type.Integer()),
    webLinks: Type.Optional(Type.Union([Type.Array(WebLinkForApiContractSchema), Type.Null()])),
  },
  { additionalProperties: false },
)

export type ReleaseEventForApiContract = Static<typeof ReleaseEventForApiContractSchema>

export const AlbumContractSchema = Type.Object(
  {
    additionalNames: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    artistString: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    coverPictureMime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    createDate: Type.Optional(Type.String({ format: 'date-time' })),
    deleted: Type.Optional(Type.Boolean()),
    discType: Type.Optional(DiscTypeSchema),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ratingAverage: Type.Optional(Type.Number()),
    ratingCount: Type.Optional(Type.Integer()),
    releaseDate: Type.Optional(OptionalDateTimeContractSchema),
    releaseEvent: Type.Optional(ReleaseEventForApiContractSchema),
    status: Type.Optional(EntryStatusSchema),
    version: Type.Optional(Type.Integer()),
  },
  { additionalProperties: false },
)

export type AlbumContract = Static<typeof AlbumContractSchema>

export const DiscMediaTypeSchema = Type.Union([Type.Literal('Audio'), Type.Literal('Video')])

export type DiscMediaType = Static<typeof DiscMediaTypeSchema>

export const AlbumDiscPropertiesContractSchema = Type.Object(
  {
    discNumber: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.Integer()),
    mediaType: Type.Optional(DiscMediaTypeSchema),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { additionalProperties: false },
)

export type AlbumDiscPropertiesContract = Static<typeof AlbumDiscPropertiesContractSchema>

export const ArtistCategoriesSchema = Type.Union([
  Type.Literal('Nothing'),
  Type.Literal('Vocalist'),
  Type.Literal('Producer'),
  Type.Literal('Animator'),
  Type.Literal('Label'),
  Type.Literal('Circle'),
  Type.Literal('Other'),
  Type.Literal('Band'),
  Type.Literal('Illustrator'),
  Type.Literal('Subject'),
])

export type ArtistCategories = Static<typeof ArtistCategoriesSchema>

export const ArtistRolesSchema = Type.Union([
  Type.Literal('Default'),
  Type.Literal('Animator'),
  Type.Literal('Arranger'),
  Type.Literal('Composer'),
  Type.Literal('Distributor'),
  Type.Literal('Illustrator'),
  Type.Literal('Instrumentalist'),
  Type.Literal('Lyricist'),
  Type.Literal('Mastering'),
  Type.Literal('Publisher'),
  Type.Literal('Vocalist'),
  Type.Literal('VoiceManipulator'),
  Type.Literal('Other'),
  Type.Literal('Mixer'),
  Type.Literal('Chorus'),
  Type.Literal('Encoder'),
  Type.Literal('VocalDataProvider'),
])

export type ArtistRoles = Static<typeof ArtistRolesSchema>

export const ArtistForAlbumForApiContractSchema = Type.Object(
  {
    artist: Type.Optional(ArtistContractSchema),
    categories: Type.Optional(ArtistCategoriesSchema),
    effectiveRoles: Type.Optional(ArtistRolesSchema),
    isSupport: Type.Optional(Type.Boolean()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    roles: Type.Optional(ArtistRolesSchema),
  },
  { additionalProperties: false },
)

export type ArtistForAlbumForApiContract = Static<typeof ArtistForAlbumForApiContractSchema>

export const AlbumIdentifierContractSchema = Type.Object(
  { value: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
  { additionalProperties: false },
)

export type AlbumIdentifierContract = Static<typeof AlbumIdentifierContractSchema>

export const SongVoteRatingSchema = Type.Union([
  Type.Literal('Nothing'),
  Type.Literal('Dislike'),
  Type.Literal('Like'),
  Type.Literal('Favorite'),
])

export type SongVoteRating = Static<typeof SongVoteRatingSchema>

export const ArtistForSongContractSchema = Type.Object(
  {
    artist: Type.Optional(ArtistContractSchema),
    categories: Type.Optional(ArtistCategoriesSchema),
    effectiveRoles: Type.Optional(ArtistRolesSchema),
    id: Type.Optional(Type.Integer()),
    isCustomName: Type.Optional(Type.Boolean()),
    isSupport: Type.Optional(Type.Boolean()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    roles: Type.Optional(ArtistRolesSchema),
  },
  { additionalProperties: false },
)

export type ArtistForSongContract = Static<typeof ArtistForSongContractSchema>

export const TranslationTypeSchema = Type.Union([
  Type.Literal('Original'),
  Type.Literal('Romanized'),
  Type.Literal('Translation'),
])

export type TranslationType = Static<typeof TranslationTypeSchema>

export const LyricsForSongContractSchema = Type.Object(
  {
    cultureCode: Type.Optional(Type.Union([Type.String({ default: '' }), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    source: Type.Optional(Type.Union([Type.String({ default: '' }), Type.Null()])),
    translationType: Type.Optional(TranslationTypeSchema),
    url: Type.Optional(Type.Union([Type.String({ default: '' }), Type.Null()])),
    value: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { additionalProperties: false },
)

export type LyricsForSongContract = Static<typeof LyricsForSongContractSchema>

export const PVServicesSchema = Type.Union([
  Type.Literal('Nothing'),
  Type.Literal('NicoNicoDouga'),
  Type.Literal('Youtube'),
  Type.Literal('SoundCloud'),
  Type.Literal('Vimeo'),
  Type.Literal('Piapro'),
  Type.Literal('Bilibili'),
  Type.Literal('File'),
  Type.Literal('LocalFile'),
  Type.Literal('Creofuga'),
  Type.Literal('Bandcamp'),
])

export type PVServices = Static<typeof PVServicesSchema>

export const SongForApiContractSchema = Type.Object(
  {
    additionalNames: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    albums: Type.Optional(Type.Union([Type.Array(AlbumContractSchema), Type.Null()])),
    artistString: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    artists: Type.Optional(Type.Union([Type.Array(ArtistForSongContractSchema), Type.Null()])),
    createDate: Type.Optional(Type.String({ format: 'date-time' })),
    defaultName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    defaultNameLanguage: Type.Optional(ContentLanguageSelectionSchema),
    deleted: Type.Optional(Type.Boolean()),
    favoritedTimes: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.Integer()),
    lengthSeconds: Type.Optional(Type.Integer()),
    lyrics: Type.Optional(Type.Union([Type.Array(LyricsForSongContractSchema), Type.Null()])),
    mainPicture: Type.Optional(EntryThumbForApiContractSchema),
    maxMilliBpm: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    mergedTo: Type.Optional(Type.Integer()),
    minMilliBpm: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    names: Type.Optional(Type.Union([Type.Array(LocalizedStringContractSchema), Type.Null()])),
    originalVersionId: Type.Optional(Type.Integer()),
    publishDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    pvServices: Type.Optional(PVServicesSchema),
    pvs: Type.Optional(Type.Union([Type.Array(PVContractSchema), Type.Null()])),
    ratingScore: Type.Optional(Type.Integer()),
    releaseEvent: Type.Optional(ReleaseEventForApiContractSchema),
    songType: Type.Optional(SongTypeSchema),
    status: Type.Optional(EntryStatusSchema),
    tags: Type.Optional(Type.Union([Type.Array(TagUsageForApiContractSchema), Type.Null()])),
    thumbUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    version: Type.Optional(Type.Integer()),
    webLinks: Type.Optional(Type.Union([Type.Array(WebLinkForApiContractSchema), Type.Null()])),
  },
  { additionalProperties: false },
)

export type SongForApiContract = Static<typeof SongForApiContractSchema>

export const SongInAlbumForApiContractSchema = Type.Object(
  {
    discNumber: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    rating: Type.Optional(SongVoteRatingSchema),
    song: Type.Optional(SongForApiContractSchema),
    trackNumber: Type.Optional(Type.Integer()),
  },
  { additionalProperties: false },
)

export type SongInAlbumForApiContract = Static<typeof SongInAlbumForApiContractSchema>

export const AlbumForApiContractSchema = Type.Object(
  {
    additionalNames: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    artistString: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    artists: Type.Optional(
      Type.Union([Type.Array(ArtistForAlbumForApiContractSchema), Type.Null()]),
    ),
    barcode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    catalogNumber: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    createDate: Type.Optional(Type.String({ format: 'date-time' })),
    defaultName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    defaultNameLanguage: Type.Optional(ContentLanguageSelectionSchema),
    deleted: Type.Optional(Type.Boolean()),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    discType: Type.Optional(DiscTypeSchema),
    discs: Type.Optional(Type.Union([Type.Array(AlbumDiscPropertiesContractSchema), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    identifiers: Type.Optional(
      Type.Union([Type.Array(AlbumIdentifierContractSchema), Type.Null()]),
    ),
    mainPicture: Type.Optional(EntryThumbForApiContractSchema),
    mergedTo: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    names: Type.Optional(Type.Union([Type.Array(LocalizedStringContractSchema), Type.Null()])),
    pvs: Type.Optional(Type.Union([Type.Array(PVContractSchema), Type.Null()])),
    ratingAverage: Type.Optional(Type.Number()),
    ratingCount: Type.Optional(Type.Integer()),
    releaseDate: Type.Optional(OptionalDateTimeContractSchema),
    releaseEvent: Type.Optional(ReleaseEventForApiContractSchema),
    status: Type.Optional(EntryStatusSchema),
    tags: Type.Optional(Type.Union([Type.Array(TagUsageForApiContractSchema), Type.Null()])),
    tracks: Type.Optional(Type.Union([Type.Array(SongInAlbumForApiContractSchema), Type.Null()])),
    version: Type.Optional(Type.Integer()),
    webLinks: Type.Optional(Type.Union([Type.Array(WebLinkForApiContractSchema), Type.Null()])),
  },
  { additionalProperties: false },
)

export type AlbumForApiContract = Static<typeof AlbumForApiContractSchema>

export const AlbumForApiContractPartialFindResultSchema = Type.Object(
  {
    items: Type.Optional(Type.Union([Type.Array(AlbumForApiContractSchema), Type.Null()])),
    term: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    totalCount: Type.Optional(Type.Integer()),
  },
  { additionalProperties: false },
)

export type AlbumForApiContractPartialFindResult = Static<
  typeof AlbumForApiContractPartialFindResultSchema
>

export const MediaTypeSchema = Type.Union([
  Type.Literal('PhysicalDisc'),
  Type.Literal('DigitalDownload'),
  Type.Literal('Other'),
])

export type MediaType = Static<typeof MediaTypeSchema>

export const PurchaseStatusSchema = Type.Union([
  Type.Literal('Nothing'),
  Type.Literal('Wishlisted'),
  Type.Literal('Ordered'),
  Type.Literal('Owned'),
])

export type PurchaseStatus = Static<typeof PurchaseStatusSchema>

export const AlbumForUserForApiContractSchema = Type.Object(
  {
    album: Type.Optional(AlbumForApiContractSchema),
    mediaType: Type.Optional(MediaTypeSchema),
    purchaseStatus: Type.Optional(PurchaseStatusSchema),
    rating: Type.Optional(Type.Integer()),
    user: Type.Optional(UserForApiContractSchema),
  },
  { additionalProperties: false },
)

export type AlbumForUserForApiContract = Static<typeof AlbumForUserForApiContractSchema>

export const AlbumForUserForApiContractPartialFindResultSchema = Type.Object(
  {
    items: Type.Optional(Type.Union([Type.Array(AlbumForUserForApiContractSchema), Type.Null()])),
    term: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    totalCount: Type.Optional(Type.Integer()),
  },
  { additionalProperties: false },
)

export type AlbumForUserForApiContractPartialFindResult = Static<
  typeof AlbumForUserForApiContractPartialFindResultSchema
>

export const AlbumOptionalFieldsSchema = Type.Union([
  Type.Literal('None'),
  Type.Literal('AdditionalNames'),
  Type.Literal('Artists'),
  Type.Literal('Description'),
  Type.Literal('Discs'),
  Type.Literal('Identifiers'),
  Type.Literal('MainPicture'),
  Type.Literal('Names'),
  Type.Literal('PVs'),
  Type.Literal('ReleaseEvent'),
  Type.Literal('Tags'),
  Type.Literal('Tracks'),
  Type.Literal('WebLinks'),
])

export type AlbumOptionalFields = Static<typeof AlbumOptionalFieldsSchema>

export const AlbumReviewContractSchema = Type.Object(
  {
    albumId: Type.Optional(Type.Integer()),
    date: Type.Optional(Type.String({ format: 'date-time' })),
    id: Type.Optional(Type.Integer()),
    languageCode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    text: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    user: Type.Optional(UserForApiContractSchema),
  },
  { additionalProperties: false },
)

export type AlbumReviewContract = Static<typeof AlbumReviewContractSchema>

export const AlbumSortRuleSchema = Type.Union([
  Type.Literal('None'),
  Type.Literal('Name'),
  Type.Literal('ReleaseDate'),
  Type.Literal('ReleaseDateWithNulls'),
  Type.Literal('AdditionDate'),
  Type.Literal('RatingAverage'),
  Type.Literal('RatingTotal'),
  Type.Literal('NameThenReleaseDate'),
  Type.Literal('CollectionCount'),
])

export type AlbumSortRule = Static<typeof AlbumSortRuleSchema>

export const ArtistAlbumParticipationStatusSchema = Type.Union([
  Type.Literal('Everything'),
  Type.Literal('OnlyMainAlbums'),
  Type.Literal('OnlyCollaborations'),
])

export type ArtistAlbumParticipationStatus = Static<typeof ArtistAlbumParticipationStatusSchema>

export const ArtistLinkTypeSchema = Type.Union([
  Type.Literal('CharacterDesigner'),
  Type.Literal('Group'),
  Type.Literal('Illustrator'),
  Type.Literal('Manager'),
  Type.Literal('VoiceProvider'),
])

export type ArtistLinkType = Static<typeof ArtistLinkTypeSchema>

export const ArtistForArtistForApiContractSchema = Type.Object(
  { artist: Type.Optional(ArtistContractSchema), linkType: Type.Optional(ArtistLinkTypeSchema) },
  { additionalProperties: false },
)

export type ArtistForArtistForApiContract = Static<typeof ArtistForArtistForApiContractSchema>

export const ArtistRelationsForApiSchema = Type.Object(
  {
    latestAlbums: Type.Optional(Type.Union([Type.Array(AlbumForApiContractSchema), Type.Null()])),
    latestEvents: Type.Optional(
      Type.Union([Type.Array(ReleaseEventForApiContractSchema), Type.Null()]),
    ),
    latestSongs: Type.Optional(Type.Union([Type.Array(SongForApiContractSchema), Type.Null()])),
    popularAlbums: Type.Optional(Type.Union([Type.Array(AlbumForApiContractSchema), Type.Null()])),
    popularSongs: Type.Optional(Type.Union([Type.Array(SongForApiContractSchema), Type.Null()])),
  },
  { additionalProperties: false },
)

export type ArtistRelationsForApi = Static<typeof ArtistRelationsForApiSchema>

export const ArtistForApiContractSchema = Type.Object(
  {
    additionalNames: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    artistLinks: Type.Optional(
      Type.Union([Type.Array(ArtistForArtistForApiContractSchema), Type.Null()]),
    ),
    artistLinksReverse: Type.Optional(
      Type.Union([Type.Array(ArtistForArtistForApiContractSchema), Type.Null()]),
    ),
    artistType: Type.Optional(ArtistTypeSchema),
    baseVoicebank: Type.Optional(ArtistContractSchema),
    createDate: Type.Optional(Type.String({ format: 'date-time' })),
    defaultName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    defaultNameLanguage: Type.Optional(ContentLanguageSelectionSchema),
    deleted: Type.Optional(Type.Boolean()),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    mainPicture: Type.Optional(EntryThumbForApiContractSchema),
    mergedTo: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    names: Type.Optional(Type.Union([Type.Array(LocalizedStringContractSchema), Type.Null()])),
    pictureMime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    relations: Type.Optional(ArtistRelationsForApiSchema),
    releaseDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    status: Type.Optional(EntryStatusSchema),
    tags: Type.Optional(Type.Union([Type.Array(TagUsageForApiContractSchema), Type.Null()])),
    version: Type.Optional(Type.Integer()),
    webLinks: Type.Optional(Type.Union([Type.Array(WebLinkForApiContractSchema), Type.Null()])),
  },
  { additionalProperties: false },
)

export type ArtistForApiContract = Static<typeof ArtistForApiContractSchema>

export const ArtistForApiContractPartialFindResultSchema = Type.Object(
  {
    items: Type.Optional(Type.Union([Type.Array(ArtistForApiContractSchema), Type.Null()])),
    term: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    totalCount: Type.Optional(Type.Integer()),
  },
  { additionalProperties: false },
)

export type ArtistForApiContractPartialFindResult = Static<
  typeof ArtistForApiContractPartialFindResultSchema
>

export const ArtistForUserForApiContractSchema = Type.Object(
  { artist: Type.Optional(ArtistForApiContractSchema), id: Type.Optional(Type.Integer()) },
  { additionalProperties: false },
)

export type ArtistForUserForApiContract = Static<typeof ArtistForUserForApiContractSchema>

export const ArtistForUserForApiContractPartialFindResultSchema = Type.Object(
  {
    items: Type.Optional(Type.Union([Type.Array(ArtistForUserForApiContractSchema), Type.Null()])),
    term: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    totalCount: Type.Optional(Type.Integer()),
  },
  { additionalProperties: false },
)

export type ArtistForUserForApiContractPartialFindResult = Static<
  typeof ArtistForUserForApiContractPartialFindResultSchema
>

export const ArtistOptionalFieldsSchema = Type.Union([
  Type.Literal('None'),
  Type.Literal('AdditionalNames'),
  Type.Literal('ArtistLinks'),
  Type.Literal('ArtistLinksReverse'),
  Type.Literal('BaseVoicebank'),
  Type.Literal('Description'),
  Type.Literal('MainPicture'),
  Type.Literal('Names'),
  Type.Literal('Tags'),
  Type.Literal('WebLinks'),
])

export type ArtistOptionalFields = Static<typeof ArtistOptionalFieldsSchema>

export const ArtistRelationsFieldsSchema = Type.Union([
  Type.Literal('None'),
  Type.Literal('LatestAlbums'),
  Type.Literal('LatestEvents'),
  Type.Literal('LatestSongs'),
  Type.Literal('PopularAlbums'),
  Type.Literal('PopularSongs'),
  Type.Literal('All'),
])

export type ArtistRelationsFields = Static<typeof ArtistRelationsFieldsSchema>

export const ArtistSortRuleSchema = Type.Union([
  Type.Literal('None'),
  Type.Literal('Name'),
  Type.Literal('AdditionDate'),
  Type.Literal('AdditionDateAsc'),
  Type.Literal('ReleaseDate'),
  Type.Literal('SongCount'),
  Type.Literal('SongRating'),
  Type.Literal('FollowerCount'),
  Type.Literal('ArtistType'),
])

export type ArtistSortRule = Static<typeof ArtistSortRuleSchema>

export const CommentForApiContractSchema = Type.Object(
  {
    author: Type.Optional(UserForApiContractSchema),
    authorName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    created: Type.Optional(Type.String({ format: 'date-time' })),
    entry: Type.Optional(EntryForApiContractSchema),
    id: Type.Optional(Type.Integer()),
    message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { additionalProperties: false },
)

export type CommentForApiContract = Static<typeof CommentForApiContractSchema>

export const CommentForApiContractPartialFindResultSchema = Type.Object(
  {
    items: Type.Optional(Type.Union([Type.Array(CommentForApiContractSchema), Type.Null()])),
    term: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    totalCount: Type.Optional(Type.Integer()),
  },
  { additionalProperties: false },
)

export type CommentForApiContractPartialFindResult = Static<
  typeof CommentForApiContractPartialFindResultSchema
>

export const CommentOptionalFieldsSchema = Type.Union([Type.Literal('None'), Type.Literal('Entry')])

export type CommentOptionalFields = Static<typeof CommentOptionalFieldsSchema>

export const CommentSortRuleSchema = Type.Union([
  Type.Literal('CreateDateDescending'),
  Type.Literal('CreateDate'),
])

export type CommentSortRule = Static<typeof CommentSortRuleSchema>

export const ContentLanguagePreferenceSchema = Type.Union([
  Type.Literal('Default'),
  Type.Literal('Japanese'),
  Type.Literal('Romaji'),
  Type.Literal('English'),
])

export type ContentLanguagePreference = Static<typeof ContentLanguagePreferenceSchema>

export const UserReportTypeSchema = Type.Union([
  Type.Literal('MaliciousIP'),
  Type.Literal('Spamming'),
  Type.Literal('RemovePermissions'),
  Type.Literal('Other'),
])

export type UserReportType = Static<typeof UserReportTypeSchema>

export const CreateReportModelSchema = Type.Object(
  {
    reason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    reportType: Type.Optional(UserReportTypeSchema),
  },
  { additionalProperties: false },
)

export type CreateReportModel = Static<typeof CreateReportModelSchema>

export const DiscussionFolderContractSchema = Type.Object(
  {
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    lastTopicAuthor: Type.Optional(UserForApiContractSchema),
    lastTopicDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    topicCount: Type.Optional(Type.Integer()),
  },
  { additionalProperties: false },
)

export type DiscussionFolderContract = Static<typeof DiscussionFolderContractSchema>

export const DiscussionFolderOptionalFieldsSchema = Type.Union([
  Type.Literal('None'),
  Type.Literal('LastTopic'),
  Type.Literal('TopicCount'),
])

export type DiscussionFolderOptionalFields = Static<typeof DiscussionFolderOptionalFieldsSchema>

export const DiscussionTopicContractSchema = Type.Object(
  {
    author: Type.Optional(UserForApiContractSchema),
    commentCount: Type.Optional(Type.Integer()),
    comments: Type.Optional(Type.Union([Type.Array(CommentForApiContractSchema), Type.Null()])),
    content: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    created: Type.Optional(Type.String({ format: 'date-time' })),
    folderId: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.Integer()),
    lastComment: Type.Optional(CommentForApiContractSchema),
    locked: Type.Optional(Type.Boolean()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { additionalProperties: false },
)

export type DiscussionTopicContract = Static<typeof DiscussionTopicContractSchema>

export const DiscussionTopicContractPartialFindResultSchema = Type.Object(
  {
    items: Type.Optional(Type.Union([Type.Array(DiscussionTopicContractSchema), Type.Null()])),
    term: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    totalCount: Type.Optional(Type.Integer()),
  },
  { additionalProperties: false },
)

export type DiscussionTopicContractPartialFindResult = Static<
  typeof DiscussionTopicContractPartialFindResultSchema
>

export const DiscussionTopicOptionalFieldsSchema = Type.Union([
  Type.Literal('None'),
  Type.Literal('Comments'),
  Type.Literal('CommentCount'),
  Type.Literal('Content'),
  Type.Literal('LastComment'),
  Type.Literal('All'),
])

export type DiscussionTopicOptionalFields = Static<typeof DiscussionTopicOptionalFieldsSchema>

export const DiscussionTopicSortRuleSchema = Type.Union([
  Type.Literal('None'),
  Type.Literal('Name'),
  Type.Literal('DateCreated'),
  Type.Literal('LastCommentDate'),
])

export type DiscussionTopicSortRule = Static<typeof DiscussionTopicSortRuleSchema>

export const DistanceUnitSchema = Type.Union([Type.Literal('Kilometers'), Type.Literal('Miles')])

export type DistanceUnit = Static<typeof DistanceUnitSchema>

export const EnglishTranslatedStringContractSchema = Type.Object(
  {
    english: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    original: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { additionalProperties: false },
)

export type EnglishTranslatedStringContract = Static<typeof EnglishTranslatedStringContractSchema>

export const EntryEditDataContractSchema = Type.Object(
  {
    time: Type.Optional(Type.String({ format: 'date-time' })),
    userId: Type.Optional(Type.Integer()),
    userName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { additionalProperties: false },
)

export type EntryEditDataContract = Static<typeof EntryEditDataContractSchema>

export const EntryForApiContractPartialFindResultSchema = Type.Object(
  {
    items: Type.Optional(Type.Union([Type.Array(EntryForApiContractSchema), Type.Null()])),
    term: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    totalCount: Type.Optional(Type.Integer()),
  },
  { additionalProperties: false },
)

export type EntryForApiContractPartialFindResult = Static<
  typeof EntryForApiContractPartialFindResultSchema
>

export const EntryOptionalFieldsSchema = Type.Union([
  Type.Literal('None'),
  Type.Literal('AdditionalNames'),
  Type.Literal('Description'),
  Type.Literal('MainPicture'),
  Type.Literal('Names'),
  Type.Literal('PVs'),
  Type.Literal('Tags'),
  Type.Literal('WebLinks'),
])

export type EntryOptionalFields = Static<typeof EntryOptionalFieldsSchema>

export const EntrySortRuleSchema = Type.Union([
  Type.Literal('None'),
  Type.Literal('Name'),
  Type.Literal('AdditionDate'),
  Type.Literal('ActivityDate'),
])

export type EntrySortRule = Static<typeof EntrySortRuleSchema>

export const EntryTypesSchema = Type.Union([
  Type.Literal('Nothing'),
  Type.Literal('Album'),
  Type.Literal('Artist'),
  Type.Literal('DiscussionTopic'),
  Type.Literal('PV'),
  Type.Literal('ReleaseEvent'),
  Type.Literal('ReleaseEventSeries'),
  Type.Literal('Song'),
  Type.Literal('SongList'),
  Type.Literal('Tag'),
  Type.Literal('User'),
  Type.Literal('Venue'),
])

export type EntryTypes = Static<typeof EntryTypesSchema>

export const EventReportTypeSchema = Type.Union([
  Type.Literal('InvalidInfo'),
  Type.Literal('Duplicate'),
  Type.Literal('Inappropriate'),
  Type.Literal('Other'),
])

export type EventReportType = Static<typeof EventReportTypeSchema>

export const EventSortRuleSchema = Type.Union([
  Type.Literal('None'),
  Type.Literal('Name'),
  Type.Literal('Date'),
  Type.Literal('AdditionDate'),
  Type.Literal('SeriesName'),
  Type.Literal('VenueName'),
])

export type EventSortRule = Static<typeof EventSortRuleSchema>

export const LocalizedStringWithIdContractSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    language: Type.Optional(ContentLanguageSelectionSchema),
    value: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { additionalProperties: false },
)

export type LocalizedStringWithIdContract = Static<typeof LocalizedStringWithIdContractSchema>

export const LogicalGroupingSchema = Type.Union([Type.Literal('And'), Type.Literal('Or')])

export type LogicalGrouping = Static<typeof LogicalGroupingSchema>

export const NameMatchModeSchema = Type.Union([
  Type.Literal('Auto'),
  Type.Literal('Partial'),
  Type.Literal('StartsWith'),
  Type.Literal('Exact'),
  Type.Literal('Words'),
])

export type NameMatchMode = Static<typeof NameMatchModeSchema>

export const SongContractSchema = Type.Object(
  {
    additionalNames: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    artistString: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    createDate: Type.Optional(Type.String({ format: 'date-time' })),
    deleted: Type.Optional(Type.Boolean()),
    favoritedTimes: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.Integer()),
    lengthSeconds: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    nicoId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    publishDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    pvServices: Type.Optional(PVServicesSchema),
    ratingScore: Type.Optional(Type.Integer()),
    songType: Type.Optional(SongTypeSchema),
    status: Type.Optional(EntryStatusSchema),
    thumbUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    version: Type.Optional(Type.Integer()),
  },
  { additionalProperties: false },
)

export type SongContract = Static<typeof SongContractSchema>

export const PVForSongContractSchema = Type.Object(
  {
    author: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    createdBy: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    disabled: Type.Optional(Type.Boolean()),
    extendedMetadata: Type.Optional(PVExtendedMetadataSchema),
    id: Type.Optional(Type.Integer()),
    length: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    publishDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    pvId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    pvType: Type.Optional(PVTypeSchema),
    service: Type.Optional(PVServiceSchema),
    song: Type.Optional(SongContractSchema),
    thumbUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { additionalProperties: false },
)

export type PVForSongContract = Static<typeof PVForSongContractSchema>

export const PVForSongContractPartialFindResultSchema = Type.Object(
  {
    items: Type.Optional(Type.Union([Type.Array(PVForSongContractSchema), Type.Null()])),
    term: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    totalCount: Type.Optional(Type.Integer()),
  },
  { additionalProperties: false },
)

export type PVForSongContractPartialFindResult = Static<
  typeof PVForSongContractPartialFindResultSchema
>

export const PurchaseStatusesSchema = Type.Union([
  Type.Literal('Nothing'),
  Type.Literal('Wishlisted'),
  Type.Literal('Ordered'),
  Type.Literal('Owned'),
  Type.Literal('All'),
])

export type PurchaseStatuses = Static<typeof PurchaseStatusesSchema>

export const RatedSongForUserForApiContractSchema = Type.Object(
  {
    date: Type.Optional(Type.String({ format: 'date-time' })),
    rating: Type.Optional(SongVoteRatingSchema),
    song: Type.Optional(SongForApiContractSchema),
    user: Type.Optional(UserForApiContractSchema),
  },
  { additionalProperties: false },
)

export type RatedSongForUserForApiContract = Static<typeof RatedSongForUserForApiContractSchema>

export const RatedSongForUserForApiContractPartialFindResultSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Union([Type.Array(RatedSongForUserForApiContractSchema), Type.Null()]),
    ),
    term: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    totalCount: Type.Optional(Type.Integer()),
  },
  { additionalProperties: false },
)

export type RatedSongForUserForApiContractPartialFindResult = Static<
  typeof RatedSongForUserForApiContractPartialFindResultSchema
>

export const RatedSongForUserSortRuleSchema = Type.Union([
  Type.Literal('None'),
  Type.Literal('Name'),
  Type.Literal('AdditionDate'),
  Type.Literal('PublishDate'),
  Type.Literal('FavoritedTimes'),
  Type.Literal('RatingScore'),
  Type.Literal('RatingDate'),
])

export type RatedSongForUserSortRule = Static<typeof RatedSongForUserSortRuleSchema>

export const RelatedSongsContractSchema = Type.Object(
  {
    artistMatches: Type.Optional(Type.Union([Type.Array(SongForApiContractSchema), Type.Null()])),
    likeMatches: Type.Optional(Type.Union([Type.Array(SongForApiContractSchema), Type.Null()])),
    tagMatches: Type.Optional(Type.Union([Type.Array(SongForApiContractSchema), Type.Null()])),
  },
  { additionalProperties: false },
)

export type RelatedSongsContract = Static<typeof RelatedSongsContractSchema>

export const ReleaseEventForApiContractPartialFindResultSchema = Type.Object(
  {
    items: Type.Optional(Type.Union([Type.Array(ReleaseEventForApiContractSchema), Type.Null()])),
    term: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    totalCount: Type.Optional(Type.Integer()),
  },
  { additionalProperties: false },
)

export type ReleaseEventForApiContractPartialFindResult = Static<
  typeof ReleaseEventForApiContractPartialFindResultSchema
>

export const ReleaseEventOptionalFieldsSchema = Type.Union([
  Type.Literal('None'),
  Type.Literal('AdditionalNames'),
  Type.Literal('Artists'),
  Type.Literal('Description'),
  Type.Literal('MainPicture'),
  Type.Literal('Names'),
  Type.Literal('Series'),
  Type.Literal('SongList'),
  Type.Literal('Tags'),
  Type.Literal('Venue'),
  Type.Literal('WebLinks'),
  Type.Literal('PVs'),
])

export type ReleaseEventOptionalFields = Static<typeof ReleaseEventOptionalFieldsSchema>

export const ReleaseEventSeriesForApiContractSchema = Type.Object(
  {
    additionalNames: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    category: Type.Optional(EventCategorySchema),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    events: Type.Optional(Type.Union([Type.Array(ReleaseEventForApiContractSchema), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    mainPicture: Type.Optional(EntryThumbForApiContractSchema),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    names: Type.Optional(Type.Union([Type.Array(LocalizedStringContractSchema), Type.Null()])),
    status: Type.Optional(EntryStatusSchema),
    urlSlug: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    version: Type.Optional(Type.Integer()),
    webLinks: Type.Optional(Type.Union([Type.Array(WebLinkForApiContractSchema), Type.Null()])),
  },
  { additionalProperties: false },
)

export type ReleaseEventSeriesForApiContract = Static<typeof ReleaseEventSeriesForApiContractSchema>

export const ReleaseEventSeriesForApiContractPartialFindResultSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Union([Type.Array(ReleaseEventSeriesForApiContractSchema), Type.Null()]),
    ),
    term: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    totalCount: Type.Optional(Type.Integer()),
  },
  { additionalProperties: false },
)

export type ReleaseEventSeriesForApiContractPartialFindResult = Static<
  typeof ReleaseEventSeriesForApiContractPartialFindResultSchema
>

export const ReleaseEventSeriesForEditForApiContractSchema = Type.Object(
  {
    category: Type.Optional(EventCategorySchema),
    defaultNameLanguage: Type.Optional(ContentLanguageSelectionSchema),
    deleted: Type.Optional(Type.Boolean()),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    mainPicture: Type.Optional(EntryThumbForApiContractSchema),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    names: Type.Optional(
      Type.Union([Type.Array(LocalizedStringWithIdContractSchema), Type.Null()]),
    ),
    status: Type.Optional(EntryStatusSchema),
    webLinks: Type.Optional(Type.Union([Type.Array(WebLinkForApiContractSchema), Type.Null()])),
  },
  { additionalProperties: false },
)

export type ReleaseEventSeriesForEditForApiContract = Static<
  typeof ReleaseEventSeriesForEditForApiContractSchema
>

export const ReleaseEventSeriesOptionalFieldsSchema = Type.Union([
  Type.Literal('None'),
  Type.Literal('AdditionalNames'),
  Type.Literal('Description'),
  Type.Literal('Events'),
  Type.Literal('MainPicture'),
  Type.Literal('Names'),
  Type.Literal('WebLinks'),
])

export type ReleaseEventSeriesOptionalFields = Static<typeof ReleaseEventSeriesOptionalFieldsSchema>

export const SongForApiContractPartialFindResultSchema = Type.Object(
  {
    items: Type.Optional(Type.Union([Type.Array(SongForApiContractSchema), Type.Null()])),
    term: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    totalCount: Type.Optional(Type.Integer()),
  },
  { additionalProperties: false },
)

export type SongForApiContractPartialFindResult = Static<
  typeof SongForApiContractPartialFindResultSchema
>

export const SongInListEditContractSchema = Type.Object(
  {
    notes: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    order: Type.Optional(Type.Integer()),
    song: Type.Optional(SongForApiContractSchema),
    songInListId: Type.Optional(Type.Integer()),
  },
  { additionalProperties: false },
)

export type SongInListEditContract = Static<typeof SongInListEditContractSchema>

export const SongInListForApiContractSchema = Type.Object(
  {
    notes: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    order: Type.Optional(Type.Integer()),
    song: Type.Optional(SongForApiContractSchema),
  },
  { additionalProperties: false },
)

export type SongInListForApiContract = Static<typeof SongInListForApiContractSchema>

export const SongInListForApiContractPartialFindResultSchema = Type.Object(
  {
    items: Type.Optional(Type.Union([Type.Array(SongInListForApiContractSchema), Type.Null()])),
    term: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    totalCount: Type.Optional(Type.Integer()),
  },
  { additionalProperties: false },
)

export type SongInListForApiContractPartialFindResult = Static<
  typeof SongInListForApiContractPartialFindResultSchema
>

export const SongListForApiContractSchema = Type.Object(
  {
    author: Type.Optional(UserForApiContractSchema),
    deleted: Type.Optional(Type.Boolean()),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    eventDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    events: Type.Optional(Type.Union([Type.Array(ReleaseEventForApiContractSchema), Type.Null()])),
    featuredCategory: Type.Optional(SongListFeaturedCategorySchema),
    id: Type.Optional(Type.Integer()),
    latestComments: Type.Optional(
      Type.Union([Type.Array(CommentForApiContractSchema), Type.Null()]),
    ),
    mainPicture: Type.Optional(EntryThumbForApiContractSchema),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    status: Type.Optional(EntryStatusSchema),
    tags: Type.Optional(Type.Union([Type.Array(TagUsageForApiContractSchema), Type.Null()])),
  },
  { additionalProperties: false },
)

export type SongListForApiContract = Static<typeof SongListForApiContractSchema>

export const SongListForApiContractPartialFindResultSchema = Type.Object(
  {
    items: Type.Optional(Type.Union([Type.Array(SongListForApiContractSchema), Type.Null()])),
    term: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    totalCount: Type.Optional(Type.Integer()),
  },
  { additionalProperties: false },
)

export type SongListForApiContractPartialFindResult = Static<
  typeof SongListForApiContractPartialFindResultSchema
>

export const SongListForEditForApiContractSchema = Type.Object(
  {
    deleted: Type.Optional(Type.Boolean()),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    eventDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    featuredCategory: Type.Optional(SongListFeaturedCategorySchema),
    id: Type.Optional(Type.Integer()),
    mainPicture: Type.Optional(EntryThumbForApiContractSchema),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    songLinks: Type.Optional(Type.Union([Type.Array(SongInListEditContractSchema), Type.Null()])),
    status: Type.Optional(EntryStatusSchema),
    updateNotes: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { additionalProperties: false },
)

export type SongListForEditForApiContract = Static<typeof SongListForEditForApiContractSchema>

export const SongListOptionalFieldsSchema = Type.Union([
  Type.Literal('None'),
  Type.Literal('Description'),
  Type.Literal('Events'),
  Type.Literal('MainPicture'),
  Type.Literal('Tags'),
])

export type SongListOptionalFields = Static<typeof SongListOptionalFieldsSchema>

export const SongListSortRuleSchema = Type.Union([
  Type.Literal('None'),
  Type.Literal('Name'),
  Type.Literal('Date'),
  Type.Literal('CreateDate'),
])

export type SongListSortRule = Static<typeof SongListSortRuleSchema>

export const SongOptionalFieldsSchema = Type.Union([
  Type.Literal('None'),
  Type.Literal('AdditionalNames'),
  Type.Literal('Albums'),
  Type.Literal('Artists'),
  Type.Literal('Lyrics'),
  Type.Literal('MainPicture'),
  Type.Literal('Names'),
  Type.Literal('PVs'),
  Type.Literal('ReleaseEvent'),
  Type.Literal('Tags'),
  Type.Literal('ThumbUrl'),
  Type.Literal('WebLinks'),
  Type.Literal('Bpm'),
])

export type SongOptionalFields = Static<typeof SongOptionalFieldsSchema>

export const SongRatingContractSchema = Type.Object(
  { rating: Type.Optional(SongVoteRatingSchema) },
  { additionalProperties: false },
)

export type SongRatingContract = Static<typeof SongRatingContractSchema>

export const SongSortRuleSchema = Type.Union([
  Type.Literal('None'),
  Type.Literal('Name'),
  Type.Literal('AdditionDate'),
  Type.Literal('PublishDate'),
  Type.Literal('FavoritedTimes'),
  Type.Literal('RatingScore'),
  Type.Literal('TagUsageCount'),
  Type.Literal('SongType'),
])

export type SongSortRule = Static<typeof SongSortRuleSchema>

export const SongVocalistSelectionSchema = Type.Union([
  Type.Literal('Nothing'),
  Type.Literal('Vocaloid'),
  Type.Literal('UTAU'),
  Type.Literal('Other'),
])

export type SongVocalistSelection = Static<typeof SongVocalistSelectionSchema>

export const SortDirectionSchema = Type.Union([
  Type.Literal('Ascending'),
  Type.Literal('Descending'),
])

export type SortDirection = Static<typeof SortDirectionSchema>

export const TagForApiContractSchema = Type.Object(
  {
    additionalNames: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    aliasedTo: Type.Optional(TagBaseContractSchema),
    categoryName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    createDate: Type.Optional(Type.String({ format: 'date-time' })),
    defaultNameLanguage: Type.Optional(ContentLanguageSelectionSchema),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    mainPicture: Type.Optional(EntryThumbForApiContractSchema),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    names: Type.Optional(
      Type.Union([Type.Array(LocalizedStringWithIdContractSchema), Type.Null()]),
    ),
    parent: Type.Optional(TagBaseContractSchema),
    relatedTags: Type.Optional(Type.Union([Type.Array(TagBaseContractSchema), Type.Null()])),
    status: Type.Optional(EntryStatusSchema),
    targets: Type.Optional(Type.Integer()),
    translatedDescription: Type.Optional(EnglishTranslatedStringContractSchema),
    urlSlug: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    usageCount: Type.Optional(Type.Integer()),
    version: Type.Optional(Type.Integer()),
    webLinks: Type.Optional(Type.Union([Type.Array(WebLinkForApiContractSchema), Type.Null()])),
  },
  { additionalProperties: false },
)

export type TagForApiContract = Static<typeof TagForApiContractSchema>

export const TagForApiContractPartialFindResultSchema = Type.Object(
  {
    items: Type.Optional(Type.Union([Type.Array(TagForApiContractSchema), Type.Null()])),
    term: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    totalCount: Type.Optional(Type.Integer()),
  },
  { additionalProperties: false },
)

export type TagForApiContractPartialFindResult = Static<
  typeof TagForApiContractPartialFindResultSchema
>

export const TagOptionalFieldsSchema = Type.Union([
  Type.Literal('None'),
  Type.Literal('AdditionalNames'),
  Type.Literal('AliasedTo'),
  Type.Literal('Description'),
  Type.Literal('MainPicture'),
  Type.Literal('Names'),
  Type.Literal('Parent'),
  Type.Literal('RelatedTags'),
  Type.Literal('TranslatedDescription'),
  Type.Literal('WebLinks'),
])

export type TagOptionalFields = Static<typeof TagOptionalFieldsSchema>

export const TagReportTypeSchema = Type.Union([
  Type.Literal('InvalidInfo'),
  Type.Literal('Duplicate'),
  Type.Literal('Inappropriate'),
  Type.Literal('Other'),
])

export type TagReportType = Static<typeof TagReportTypeSchema>

export const TagSortRuleSchema = Type.Union([
  Type.Literal('Nothing'),
  Type.Literal('Name'),
  Type.Literal('AdditionDate'),
  Type.Literal('UsageCount'),
])

export type TagSortRule = Static<typeof TagSortRuleSchema>

export const TagTargetTypesSchema = Type.Union([
  Type.Literal('Nothing'),
  Type.Literal('Album'),
  Type.Literal('Artist'),
  Type.Literal('AlbumArtist'),
  Type.Literal('Event'),
  Type.Literal('Song'),
  Type.Literal('AlbumSong'),
  Type.Literal('ArtistSong'),
  Type.Literal('SongList'),
  Type.Literal('All'),
])

export type TagTargetTypes = Static<typeof TagTargetTypesSchema>

export const TopSongsDateFilterTypeSchema = Type.Union([
  Type.Literal('CreateDate'),
  Type.Literal('PublishDate'),
  Type.Literal('Popularity'),
])

export type TopSongsDateFilterType = Static<typeof TopSongsDateFilterTypeSchema>

export const UserEventRelationshipTypeSchema = Type.Union([
  Type.Literal('Interested'),
  Type.Literal('Attending'),
])

export type UserEventRelationshipType = Static<typeof UserEventRelationshipTypeSchema>

export const UserForApiContractPartialFindResultSchema = Type.Object(
  {
    items: Type.Optional(Type.Union([Type.Array(UserForApiContractSchema), Type.Null()])),
    term: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    totalCount: Type.Optional(Type.Integer()),
  },
  { additionalProperties: false },
)

export type UserForApiContractPartialFindResult = Static<
  typeof UserForApiContractPartialFindResultSchema
>

export const UserInboxTypeSchema = Type.Union([
  Type.Literal('Nothing'),
  Type.Literal('Received'),
  Type.Literal('Sent'),
  Type.Literal('Notifications'),
])

export type UserInboxType = Static<typeof UserInboxTypeSchema>

export const UserMessageContractSchema = Type.Object(
  {
    body: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    createdFormatted: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    highPriority: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.Integer()),
    inbox: Type.Optional(UserInboxTypeSchema),
    read: Type.Optional(Type.Boolean()),
    receiver: Type.Optional(UserForApiContractSchema),
    sender: Type.Optional(UserForApiContractSchema),
    subject: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { additionalProperties: false },
)

export type UserMessageContract = Static<typeof UserMessageContractSchema>

export const UserMessageContractPartialFindResultSchema = Type.Object(
  {
    items: Type.Optional(Type.Union([Type.Array(UserMessageContractSchema), Type.Null()])),
    term: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    totalCount: Type.Optional(Type.Integer()),
  },
  { additionalProperties: false },
)

export type UserMessageContractPartialFindResult = Static<
  typeof UserMessageContractPartialFindResultSchema
>

export const UserOptionalFieldsSchema = Type.Union([
  Type.Literal('None'),
  Type.Literal('KnownLanguages'),
  Type.Literal('MainPicture'),
  Type.Literal('OldUsernames'),
])

export type UserOptionalFields = Static<typeof UserOptionalFieldsSchema>

export const UserSortRuleSchema = Type.Union([
  Type.Literal('RegisterDate'),
  Type.Literal('Name'),
  Type.Literal('Group'),
])

export type UserSortRule = Static<typeof UserSortRuleSchema>

export const VenueForApiContractPartialFindResultSchema = Type.Object(
  {
    items: Type.Optional(Type.Union([Type.Array(VenueForApiContractSchema), Type.Null()])),
    term: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    totalCount: Type.Optional(Type.Integer()),
  },
  { additionalProperties: false },
)

export type VenueForApiContractPartialFindResult = Static<
  typeof VenueForApiContractPartialFindResultSchema
>

export const VenueOptionalFieldsSchema = Type.Union([
  Type.Literal('None'),
  Type.Literal('AdditionalNames'),
  Type.Literal('Description'),
  Type.Literal('Events'),
  Type.Literal('Names'),
  Type.Literal('WebLinks'),
])

export type VenueOptionalFields = Static<typeof VenueOptionalFieldsSchema>

export const VenueReportTypeSchema = Type.Union([
  Type.Literal('InvalidInfo'),
  Type.Literal('Duplicate'),
  Type.Literal('Inappropriate'),
  Type.Literal('Other'),
])

export type VenueReportType = Static<typeof VenueReportTypeSchema>

export const VenueSortRuleSchema = Type.Union([
  Type.Literal('None'),
  Type.Literal('Name'),
  Type.Literal('Distance'),
])

export type VenueSortRule = Static<typeof VenueSortRuleSchema>
