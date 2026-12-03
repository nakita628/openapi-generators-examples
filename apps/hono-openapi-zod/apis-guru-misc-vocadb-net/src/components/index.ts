import * as z from 'zod'

export const UserGroupIdSchema = z
  .enum(['Nothing', 'Limited', 'Regular', 'Trusted', 'Moderator', 'Admin'])
  .meta({ ref: 'UserGroupId' })

export type UserGroupId = z.infer<typeof UserGroupIdSchema>

export const UserLanguageProficiencySchema = z
  .enum(['Nothing', 'Basics', 'Intermediate', 'Advanced', 'Native'])
  .meta({ ref: 'UserLanguageProficiency' })

export type UserLanguageProficiency = z.infer<typeof UserLanguageProficiencySchema>

export const UserKnownLanguageContractSchema = z
  .strictObject({
    cultureCode: z.string().nullable().exactOptional(),
    proficiency: UserLanguageProficiencySchema.exactOptional(),
  })
  .meta({ ref: 'UserKnownLanguageContract' })

export type UserKnownLanguageContract = z.infer<typeof UserKnownLanguageContractSchema>

export const EntryThumbForApiContractSchema = z
  .strictObject({
    mime: z.string().nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
    urlOriginal: z.string().nullable().exactOptional(),
    urlSmallThumb: z.string().nullable().exactOptional(),
    urlThumb: z.string().nullable().exactOptional(),
    urlTinyThumb: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'EntryThumbForApiContract' })

export type EntryThumbForApiContract = z.infer<typeof EntryThumbForApiContractSchema>

export const OldUsernameContractSchema = z
  .strictObject({
    date: z.iso.datetime({ offset: true }).exactOptional(),
    oldName: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'OldUsernameContract' })

export type OldUsernameContract = z.infer<typeof OldUsernameContractSchema>

export const UserForApiContractSchema = z
  .strictObject({
    active: z.boolean().exactOptional(),
    groupId: UserGroupIdSchema.exactOptional(),
    id: z.int32().exactOptional(),
    knownLanguages: z.array(UserKnownLanguageContractSchema).nullable().exactOptional(),
    mainPicture: EntryThumbForApiContractSchema.exactOptional(),
    memberSince: z.iso.datetime({ offset: true }).exactOptional(),
    name: z.string().nullable().exactOptional(),
    oldUsernames: z.array(OldUsernameContractSchema).nullable().exactOptional(),
    verifiedArtist: z.boolean().exactOptional(),
  })
  .meta({ ref: 'UserForApiContract' })

export type UserForApiContract = z.infer<typeof UserForApiContractSchema>

export const EntryStatusSchema = z
  .enum(['Draft', 'Finished', 'Approved', 'Locked'])
  .meta({ ref: 'EntryStatus' })

export type EntryStatus = z.infer<typeof EntryStatusSchema>

export const ArchivedObjectVersionForApiContractSchema = z
  .strictObject({
    agentName: z.string().nullable().exactOptional(),
    anythingChanged: z.boolean().exactOptional(),
    author: UserForApiContractSchema.exactOptional(),
    changedFields: z.array(z.string()).nullable().exactOptional(),
    created: z.iso.datetime({ offset: true }).exactOptional(),
    hidden: z.boolean().exactOptional(),
    id: z.int32().exactOptional(),
    isSnapshot: z.boolean().exactOptional(),
    notes: z.string().nullable().exactOptional(),
    reason: z.string().nullable().exactOptional(),
    status: EntryStatusSchema.exactOptional(),
    version: z.int32().exactOptional(),
  })
  .meta({ ref: 'ArchivedObjectVersionForApiContract' })

export type ArchivedObjectVersionForApiContract = z.infer<
  typeof ArchivedObjectVersionForApiContractSchema
>

export const EntryEditEventSchema = z
  .enum(['Created', 'Updated', 'Deleted', 'Restored'])
  .meta({ ref: 'EntryEditEvent' })

export type EntryEditEvent = z.infer<typeof EntryEditEventSchema>

export const ArtistTypeSchema = z
  .enum([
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
  ])
  .meta({ ref: 'ArtistType' })

export type ArtistType = z.infer<typeof ArtistTypeSchema>

export const ContentLanguageSelectionSchema = z
  .enum(['Unspecified', 'Japanese', 'Romaji', 'English'])
  .meta({ ref: 'ContentLanguageSelection' })

export type ContentLanguageSelection = z.infer<typeof ContentLanguageSelectionSchema>

export const DiscTypeSchema = z
  .enum([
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
  ])
  .meta({ ref: 'DiscType' })

export type DiscType = z.infer<typeof DiscTypeSchema>

export const EntryTypeSchema = z
  .enum([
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
  ])
  .meta({ ref: 'EntryType' })

export type EntryType = z.infer<typeof EntryTypeSchema>

export const EventCategorySchema = z
  .enum([
    'Unspecified',
    'AlbumRelease',
    'Anniversary',
    'Club',
    'Concert',
    'Contest',
    'Convention',
    'Other',
    'Festival',
  ])
  .meta({ ref: 'EventCategory' })

export type EventCategory = z.infer<typeof EventCategorySchema>

export const LocalizedStringContractSchema = z
  .strictObject({
    language: ContentLanguageSelectionSchema.exactOptional(),
    value: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'LocalizedStringContract' })

export type LocalizedStringContract = z.infer<typeof LocalizedStringContractSchema>

export const PVExtendedMetadataSchema = z
  .strictObject({ json: z.string().nullable().exactOptional() })
  .meta({ ref: 'PVExtendedMetadata' })

export type PVExtendedMetadata = z.infer<typeof PVExtendedMetadataSchema>

export const PVTypeSchema = z.enum(['Original', 'Reprint', 'Other']).meta({ ref: 'PVType' })

export type PVType = z.infer<typeof PVTypeSchema>

export const PVServiceSchema = z
  .enum([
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
  ])
  .meta({ ref: 'PVService' })

export type PVService = z.infer<typeof PVServiceSchema>

export const PVContractSchema = z
  .strictObject({
    author: z.string().nullable().exactOptional(),
    createdBy: z.int32().nullable().exactOptional(),
    disabled: z.boolean().exactOptional(),
    extendedMetadata: PVExtendedMetadataSchema.exactOptional(),
    id: z.int32().exactOptional(),
    length: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    publishDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    pvId: z.string().nullable().exactOptional(),
    pvType: PVTypeSchema.exactOptional(),
    service: PVServiceSchema.exactOptional(),
    thumbUrl: z.string().nullable().exactOptional(),
    url: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'PVContract' })

export type PVContract = z.infer<typeof PVContractSchema>

export const SongListFeaturedCategorySchema = z
  .enum(['Nothing', 'Concerts', 'VocaloidRanking', 'Pools', 'Other'])
  .meta({ ref: 'SongListFeaturedCategory' })

export type SongListFeaturedCategory = z.infer<typeof SongListFeaturedCategorySchema>

export const SongTypeSchema = z
  .enum([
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
  ])
  .meta({ ref: 'SongType' })

export type SongType = z.infer<typeof SongTypeSchema>

export const TagBaseContractSchema = z
  .strictObject({
    additionalNames: z.string().nullable().exactOptional(),
    categoryName: z.string().nullable().exactOptional(),
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    urlSlug: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'TagBaseContract' })

export type TagBaseContract = z.infer<typeof TagBaseContractSchema>

export const TagUsageForApiContractSchema = z
  .strictObject({ count: z.int32().exactOptional(), tag: TagBaseContractSchema.exactOptional() })
  .meta({ ref: 'TagUsageForApiContract' })

export type TagUsageForApiContract = z.infer<typeof TagUsageForApiContractSchema>

export const WebLinkCategorySchema = z
  .enum(['Official', 'Commercial', 'Reference', 'Other'])
  .meta({ ref: 'WebLinkCategory' })

export type WebLinkCategory = z.infer<typeof WebLinkCategorySchema>

export const ArchivedWebLinkContractSchema = z
  .strictObject({
    category: WebLinkCategorySchema.exactOptional(),
    description: z.string().nullable().exactOptional(),
    disabled: z.boolean().exactOptional(),
    url: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'ArchivedWebLinkContract' })

export type ArchivedWebLinkContract = z.infer<typeof ArchivedWebLinkContractSchema>

export const EntryForApiContractSchema = z
  .strictObject({
    activityDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    additionalNames: z.string().nullable().exactOptional(),
    artistString: z.string().nullable().exactOptional(),
    artistType: ArtistTypeSchema.exactOptional(),
    createDate: z.iso.datetime({ offset: true }).exactOptional(),
    defaultName: z.string().nullable().exactOptional(),
    defaultNameLanguage: ContentLanguageSelectionSchema.exactOptional(),
    description: z.string().nullable().exactOptional(),
    discType: DiscTypeSchema.exactOptional(),
    entryType: EntryTypeSchema.exactOptional(),
    eventCategory: EventCategorySchema.exactOptional(),
    id: z.int32().exactOptional(),
    mainPicture: EntryThumbForApiContractSchema.exactOptional(),
    name: z.string().nullable().exactOptional(),
    names: z.array(LocalizedStringContractSchema).nullable().exactOptional(),
    pvs: z.array(PVContractSchema).nullable().exactOptional(),
    releaseEventSeriesName: z.string().nullable().exactOptional(),
    songListFeaturedCategory: SongListFeaturedCategorySchema.exactOptional(),
    songType: SongTypeSchema.exactOptional(),
    status: EntryStatusSchema.exactOptional(),
    tagCategoryName: z.string().nullable().exactOptional(),
    tags: z.array(TagUsageForApiContractSchema).nullable().exactOptional(),
    urlSlug: z.string().nullable().exactOptional(),
    version: z.int32().exactOptional(),
    webLinks: z.array(ArchivedWebLinkContractSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'EntryForApiContract' })

export type EntryForApiContract = z.infer<typeof EntryForApiContractSchema>

export const ActivityEntryForApiContractSchema = z
  .strictObject({
    archivedVersion: ArchivedObjectVersionForApiContractSchema.exactOptional(),
    author: UserForApiContractSchema.exactOptional(),
    createDate: z.iso.datetime({ offset: true }).exactOptional(),
    editEvent: EntryEditEventSchema.exactOptional(),
    entry: EntryForApiContractSchema.exactOptional(),
  })
  .meta({ ref: 'ActivityEntryForApiContract' })

export type ActivityEntryForApiContract = z.infer<typeof ActivityEntryForApiContractSchema>

export const ActivityEntryForApiContractPartialFindResultSchema = z
  .strictObject({
    items: z.array(ActivityEntryForApiContractSchema).nullable().exactOptional(),
    term: z.string().nullable().exactOptional(),
    totalCount: z.int32().exactOptional(),
  })
  .meta({ ref: 'ActivityEntryForApiContractPartialFindResult' })

export type ActivityEntryForApiContractPartialFindResult = z.infer<
  typeof ActivityEntryForApiContractPartialFindResultSchema
>

export const ActivityEntryOptionalFieldsSchema = z
  .enum(['None', 'ArchivedVersion', 'Entry'])
  .meta({ ref: 'ActivityEntryOptionalFields' })

export type ActivityEntryOptionalFields = z.infer<typeof ActivityEntryOptionalFieldsSchema>

export const ActivityEntrySortRuleSchema = z
  .enum(['CreateDateDescending', 'CreateDate'])
  .meta({ ref: 'ActivityEntrySortRule' })

export type ActivityEntrySortRule = z.infer<typeof ActivityEntrySortRuleSchema>

export const AdvancedFilterTypeSchema = z
  .enum([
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
  ])
  .meta({ ref: 'AdvancedFilterType' })

export type AdvancedFilterType = z.infer<typeof AdvancedFilterTypeSchema>

export const AdvancedSearchFilterParamsSchema = z
  .strictObject({
    filterType: AdvancedFilterTypeSchema.exactOptional(),
    negate: z.boolean().exactOptional(),
    param: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'AdvancedSearchFilterParams' })

export type AdvancedSearchFilterParams = z.infer<typeof AdvancedSearchFilterParamsSchema>

export const OptionalDateTimeContractSchema = z
  .strictObject({
    day: z.int32().nullable().exactOptional(),
    formatted: z.string().nullable().exactOptional(),
    isEmpty: z.boolean().exactOptional(),
    month: z.int32().nullable().exactOptional(),
    year: z.int32().nullable().exactOptional(),
  })
  .meta({ ref: 'OptionalDateTimeContract' })

export type OptionalDateTimeContract = z.infer<typeof OptionalDateTimeContractSchema>

export const ArtistContractSchema = z
  .strictObject({
    additionalNames: z.string().nullable().exactOptional(),
    artistType: ArtistTypeSchema.exactOptional(),
    deleted: z.boolean().exactOptional(),
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    pictureMime: z.string().nullable().exactOptional(),
    releaseDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    status: EntryStatusSchema.exactOptional(),
    version: z.int32().exactOptional(),
  })
  .meta({ ref: 'ArtistContract' })

export type ArtistContract = z.infer<typeof ArtistContractSchema>

export const ArtistEventRolesSchema = z
  .enum([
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
  ])
  .meta({ ref: 'ArtistEventRoles' })

export type ArtistEventRoles = z.infer<typeof ArtistEventRolesSchema>

export const ArtistForEventContractSchema = z
  .strictObject({
    artist: ArtistContractSchema.exactOptional(),
    effectiveRoles: ArtistEventRolesSchema.exactOptional(),
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    roles: ArtistEventRolesSchema.exactOptional(),
  })
  .meta({ ref: 'ArtistForEventContract' })

export type ArtistForEventContract = z.infer<typeof ArtistForEventContractSchema>

export const WebLinkContractSchema = z
  .strictObject({
    category: WebLinkCategorySchema.exactOptional(),
    description: z.string().nullable().exactOptional(),
    descriptionOrUrl: z.string().nullable().exactOptional(),
    disabled: z.boolean().exactOptional(),
    id: z.int32().exactOptional(),
    url: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'WebLinkContract' })

export type WebLinkContract = z.infer<typeof WebLinkContractSchema>

export const ReleaseEventSeriesContractSchema = z
  .strictObject({
    additionalNames: z.string().nullable().exactOptional(),
    category: EventCategorySchema.exactOptional(),
    deleted: z.boolean().exactOptional(),
    description: z.string().nullable().exactOptional(),
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    pictureMime: z.string().nullable().exactOptional(),
    status: EntryStatusSchema.exactOptional(),
    urlSlug: z.string().nullable().exactOptional(),
    version: z.int32().exactOptional(),
    webLinks: z.array(WebLinkContractSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'ReleaseEventSeriesContract' })

export type ReleaseEventSeriesContract = z.infer<typeof ReleaseEventSeriesContractSchema>

export const SongListBaseContractSchema = z
  .strictObject({
    featuredCategory: SongListFeaturedCategorySchema.exactOptional(),
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'SongListBaseContract' })

export type SongListBaseContract = z.infer<typeof SongListBaseContractSchema>

export const OptionalGeoPointContractSchema = z
  .strictObject({
    formatted: z.string().nullable().exactOptional(),
    hasValue: z.boolean().exactOptional(),
    latitude: z.number().nullable().exactOptional(),
    longitude: z.number().nullable().exactOptional(),
  })
  .meta({ ref: 'OptionalGeoPointContract' })

export type OptionalGeoPointContract = z.infer<typeof OptionalGeoPointContractSchema>

export const VenueContractSchema = z
  .strictObject({
    additionalNames: z.string().nullable().exactOptional(),
    address: z.string().nullable().exactOptional(),
    addressCountryCode: z.string().nullable().exactOptional(),
    coordinates: OptionalGeoPointContractSchema.exactOptional(),
    deleted: z.boolean().exactOptional(),
    description: z.string().nullable().exactOptional(),
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    status: EntryStatusSchema.exactOptional(),
    version: z.int32().exactOptional(),
    webLinks: z.array(WebLinkContractSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'VenueContract' })

export type VenueContract = z.infer<typeof VenueContractSchema>

export const ReleaseEventContractSchema = z
  .strictObject({
    additionalNames: z.string().nullable().exactOptional(),
    category: EventCategorySchema.exactOptional(),
    customName: z.boolean().exactOptional(),
    date: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    deleted: z.boolean().exactOptional(),
    description: z.string().nullable().exactOptional(),
    endDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    hasVenueOrVenueName: z.boolean().meta({ readOnly: true }).exactOptional(),
    id: z.int32().exactOptional(),
    inheritedCategory: EventCategorySchema.exactOptional(),
    name: z.string().nullable().exactOptional(),
    pictureMime: z.string().nullable().exactOptional(),
    series: ReleaseEventSeriesContractSchema.exactOptional(),
    songList: SongListBaseContractSchema.exactOptional(),
    status: EntryStatusSchema.exactOptional(),
    urlSlug: z.string().nullable().exactOptional(),
    venue: VenueContractSchema.exactOptional(),
    venueName: z.string().nullable().exactOptional(),
    version: z.int32().exactOptional(),
  })
  .meta({ ref: 'ReleaseEventContract' })

export type ReleaseEventContract = z.infer<typeof ReleaseEventContractSchema>

export const WebLinkForApiContractSchema = z
  .strictObject({
    category: WebLinkCategorySchema.exactOptional(),
    description: z.string().nullable().exactOptional(),
    descriptionOrUrl: z.string().nullable().exactOptional(),
    disabled: z.boolean().exactOptional(),
    id: z.int32().exactOptional(),
    url: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'WebLinkForApiContract' })

export type WebLinkForApiContract = z.infer<typeof WebLinkForApiContractSchema>

export const VenueForApiContractSchema = z
  .strictObject({
    additionalNames: z.string().nullable().exactOptional(),
    address: z.string().nullable().exactOptional(),
    addressCountryCode: z.string().nullable().exactOptional(),
    coordinates: OptionalGeoPointContractSchema.exactOptional(),
    deleted: z.boolean().exactOptional(),
    description: z.string().nullable().exactOptional(),
    events: z.array(ReleaseEventContractSchema).nullable().exactOptional(),
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    names: z.array(LocalizedStringContractSchema).nullable().exactOptional(),
    status: EntryStatusSchema.exactOptional(),
    version: z.int32().exactOptional(),
    webLinks: z.array(WebLinkForApiContractSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'VenueForApiContract' })

export type VenueForApiContract = z.infer<typeof VenueForApiContractSchema>

export const ReleaseEventForApiContractSchema = z
  .strictObject({
    additionalNames: z.string().nullable().exactOptional(),
    artists: z.array(ArtistForEventContractSchema).nullable().exactOptional(),
    category: EventCategorySchema.exactOptional(),
    date: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    description: z.string().nullable().exactOptional(),
    endDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    id: z.int32().exactOptional(),
    mainPicture: EntryThumbForApiContractSchema.exactOptional(),
    name: z.string().nullable().exactOptional(),
    names: z.array(LocalizedStringContractSchema).nullable().exactOptional(),
    pvs: z.array(PVContractSchema).nullable().exactOptional(),
    series: ReleaseEventSeriesContractSchema.exactOptional(),
    seriesId: z.int32().nullable().exactOptional(),
    seriesNumber: z.int32().exactOptional(),
    seriesSuffix: z.string().nullable().exactOptional(),
    songList: SongListBaseContractSchema.exactOptional(),
    status: EntryStatusSchema.exactOptional(),
    tags: z.array(TagUsageForApiContractSchema).nullable().exactOptional(),
    urlSlug: z.string().nullable().exactOptional(),
    venue: VenueForApiContractSchema.exactOptional(),
    venueName: z.string().nullable().exactOptional(),
    version: z.int32().exactOptional(),
    webLinks: z.array(WebLinkForApiContractSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'ReleaseEventForApiContract' })

export type ReleaseEventForApiContract = z.infer<typeof ReleaseEventForApiContractSchema>

export const AlbumContractSchema = z
  .strictObject({
    additionalNames: z.string().nullable().exactOptional(),
    artistString: z.string().nullable().exactOptional(),
    coverPictureMime: z.string().nullable().exactOptional(),
    createDate: z.iso.datetime({ offset: true }).exactOptional(),
    deleted: z.boolean().exactOptional(),
    discType: DiscTypeSchema.exactOptional(),
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    ratingAverage: z.number().exactOptional(),
    ratingCount: z.int32().exactOptional(),
    releaseDate: OptionalDateTimeContractSchema.exactOptional(),
    releaseEvent: ReleaseEventForApiContractSchema.exactOptional(),
    status: EntryStatusSchema.exactOptional(),
    version: z.int32().exactOptional(),
  })
  .meta({ ref: 'AlbumContract' })

export type AlbumContract = z.infer<typeof AlbumContractSchema>

export const DiscMediaTypeSchema = z.enum(['Audio', 'Video']).meta({ ref: 'DiscMediaType' })

export type DiscMediaType = z.infer<typeof DiscMediaTypeSchema>

export const AlbumDiscPropertiesContractSchema = z
  .strictObject({
    discNumber: z.int32().exactOptional(),
    id: z.int32().exactOptional(),
    mediaType: DiscMediaTypeSchema.exactOptional(),
    name: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'AlbumDiscPropertiesContract' })

export type AlbumDiscPropertiesContract = z.infer<typeof AlbumDiscPropertiesContractSchema>

export const ArtistCategoriesSchema = z
  .enum([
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
  ])
  .meta({ ref: 'ArtistCategories' })

export type ArtistCategories = z.infer<typeof ArtistCategoriesSchema>

export const ArtistRolesSchema = z
  .enum([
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
  ])
  .meta({ ref: 'ArtistRoles' })

export type ArtistRoles = z.infer<typeof ArtistRolesSchema>

export const ArtistForAlbumForApiContractSchema = z
  .strictObject({
    artist: ArtistContractSchema.exactOptional(),
    categories: ArtistCategoriesSchema.exactOptional(),
    effectiveRoles: ArtistRolesSchema.exactOptional(),
    isSupport: z.boolean().exactOptional(),
    name: z.string().nullable().exactOptional(),
    roles: ArtistRolesSchema.exactOptional(),
  })
  .meta({ ref: 'ArtistForAlbumForApiContract' })

export type ArtistForAlbumForApiContract = z.infer<typeof ArtistForAlbumForApiContractSchema>

export const AlbumIdentifierContractSchema = z
  .strictObject({ value: z.string().nullable().exactOptional() })
  .meta({ ref: 'AlbumIdentifierContract' })

export type AlbumIdentifierContract = z.infer<typeof AlbumIdentifierContractSchema>

export const SongVoteRatingSchema = z
  .enum(['Nothing', 'Dislike', 'Like', 'Favorite'])
  .meta({ ref: 'SongVoteRating' })

export type SongVoteRating = z.infer<typeof SongVoteRatingSchema>

export const ArtistForSongContractSchema = z
  .strictObject({
    artist: ArtistContractSchema.exactOptional(),
    categories: ArtistCategoriesSchema.exactOptional(),
    effectiveRoles: ArtistRolesSchema.exactOptional(),
    id: z.int32().exactOptional(),
    isCustomName: z.boolean().exactOptional(),
    isSupport: z.boolean().exactOptional(),
    name: z.string().nullable().exactOptional(),
    roles: ArtistRolesSchema.exactOptional(),
  })
  .meta({ ref: 'ArtistForSongContract' })

export type ArtistForSongContract = z.infer<typeof ArtistForSongContractSchema>

export const TranslationTypeSchema = z
  .enum(['Original', 'Romanized', 'Translation'])
  .meta({ ref: 'TranslationType' })

export type TranslationType = z.infer<typeof TranslationTypeSchema>

export const LyricsForSongContractSchema = z
  .strictObject({
    cultureCode: z.string().nullable().default('').exactOptional(),
    id: z.int32().exactOptional(),
    source: z.string().nullable().default('').exactOptional(),
    translationType: TranslationTypeSchema.exactOptional(),
    url: z.string().nullable().default('').exactOptional(),
    value: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'LyricsForSongContract' })

export type LyricsForSongContract = z.infer<typeof LyricsForSongContractSchema>

export const PVServicesSchema = z
  .enum([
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
  ])
  .meta({ ref: 'PVServices' })

export type PVServices = z.infer<typeof PVServicesSchema>

export const SongForApiContractSchema = z
  .strictObject({
    additionalNames: z.string().nullable().exactOptional(),
    albums: z.array(AlbumContractSchema).nullable().exactOptional(),
    artistString: z.string().nullable().exactOptional(),
    artists: z.array(ArtistForSongContractSchema).nullable().exactOptional(),
    createDate: z.iso.datetime({ offset: true }).exactOptional(),
    defaultName: z.string().nullable().exactOptional(),
    defaultNameLanguage: ContentLanguageSelectionSchema.exactOptional(),
    deleted: z.boolean().exactOptional(),
    favoritedTimes: z.int32().exactOptional(),
    id: z.int32().exactOptional(),
    lengthSeconds: z.int32().exactOptional(),
    lyrics: z.array(LyricsForSongContractSchema).nullable().exactOptional(),
    mainPicture: EntryThumbForApiContractSchema.exactOptional(),
    maxMilliBpm: z.int32().nullable().exactOptional(),
    mergedTo: z.int32().exactOptional(),
    minMilliBpm: z.int32().nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
    names: z.array(LocalizedStringContractSchema).nullable().exactOptional(),
    originalVersionId: z.int32().exactOptional(),
    publishDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    pvServices: PVServicesSchema.exactOptional(),
    pvs: z.array(PVContractSchema).nullable().exactOptional(),
    ratingScore: z.int32().exactOptional(),
    releaseEvent: ReleaseEventForApiContractSchema.exactOptional(),
    songType: SongTypeSchema.exactOptional(),
    status: EntryStatusSchema.exactOptional(),
    tags: z.array(TagUsageForApiContractSchema).nullable().exactOptional(),
    thumbUrl: z.string().nullable().exactOptional(),
    version: z.int32().exactOptional(),
    webLinks: z.array(WebLinkForApiContractSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'SongForApiContract' })

export type SongForApiContract = z.infer<typeof SongForApiContractSchema>

export const SongInAlbumForApiContractSchema = z
  .strictObject({
    discNumber: z.int32().exactOptional(),
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    rating: SongVoteRatingSchema.exactOptional(),
    song: SongForApiContractSchema.exactOptional(),
    trackNumber: z.int32().exactOptional(),
  })
  .meta({ ref: 'SongInAlbumForApiContract' })

export type SongInAlbumForApiContract = z.infer<typeof SongInAlbumForApiContractSchema>

export const AlbumForApiContractSchema = z
  .strictObject({
    additionalNames: z.string().nullable().exactOptional(),
    artistString: z.string().nullable().exactOptional(),
    artists: z.array(ArtistForAlbumForApiContractSchema).nullable().exactOptional(),
    barcode: z.string().nullable().exactOptional(),
    catalogNumber: z.string().nullable().exactOptional(),
    createDate: z.iso.datetime({ offset: true }).exactOptional(),
    defaultName: z.string().nullable().exactOptional(),
    defaultNameLanguage: ContentLanguageSelectionSchema.exactOptional(),
    deleted: z.boolean().exactOptional(),
    description: z.string().nullable().exactOptional(),
    discType: DiscTypeSchema.exactOptional(),
    discs: z.array(AlbumDiscPropertiesContractSchema).nullable().exactOptional(),
    id: z.int32().exactOptional(),
    identifiers: z.array(AlbumIdentifierContractSchema).nullable().exactOptional(),
    mainPicture: EntryThumbForApiContractSchema.exactOptional(),
    mergedTo: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    names: z.array(LocalizedStringContractSchema).nullable().exactOptional(),
    pvs: z.array(PVContractSchema).nullable().exactOptional(),
    ratingAverage: z.number().exactOptional(),
    ratingCount: z.int32().exactOptional(),
    releaseDate: OptionalDateTimeContractSchema.exactOptional(),
    releaseEvent: ReleaseEventForApiContractSchema.exactOptional(),
    status: EntryStatusSchema.exactOptional(),
    tags: z.array(TagUsageForApiContractSchema).nullable().exactOptional(),
    tracks: z.array(SongInAlbumForApiContractSchema).nullable().exactOptional(),
    version: z.int32().exactOptional(),
    webLinks: z.array(WebLinkForApiContractSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'AlbumForApiContract' })

export type AlbumForApiContract = z.infer<typeof AlbumForApiContractSchema>

export const AlbumForApiContractPartialFindResultSchema = z
  .strictObject({
    items: z.array(AlbumForApiContractSchema).nullable().exactOptional(),
    term: z.string().nullable().exactOptional(),
    totalCount: z.int32().exactOptional(),
  })
  .meta({ ref: 'AlbumForApiContractPartialFindResult' })

export type AlbumForApiContractPartialFindResult = z.infer<
  typeof AlbumForApiContractPartialFindResultSchema
>

export const MediaTypeSchema = z
  .enum(['PhysicalDisc', 'DigitalDownload', 'Other'])
  .meta({ ref: 'MediaType' })

export type MediaType = z.infer<typeof MediaTypeSchema>

export const PurchaseStatusSchema = z
  .enum(['Nothing', 'Wishlisted', 'Ordered', 'Owned'])
  .meta({ ref: 'PurchaseStatus' })

export type PurchaseStatus = z.infer<typeof PurchaseStatusSchema>

export const AlbumForUserForApiContractSchema = z
  .strictObject({
    album: AlbumForApiContractSchema.exactOptional(),
    mediaType: MediaTypeSchema.exactOptional(),
    purchaseStatus: PurchaseStatusSchema.exactOptional(),
    rating: z.int32().exactOptional(),
    user: UserForApiContractSchema.exactOptional(),
  })
  .meta({ ref: 'AlbumForUserForApiContract' })

export type AlbumForUserForApiContract = z.infer<typeof AlbumForUserForApiContractSchema>

export const AlbumForUserForApiContractPartialFindResultSchema = z
  .strictObject({
    items: z.array(AlbumForUserForApiContractSchema).nullable().exactOptional(),
    term: z.string().nullable().exactOptional(),
    totalCount: z.int32().exactOptional(),
  })
  .meta({ ref: 'AlbumForUserForApiContractPartialFindResult' })

export type AlbumForUserForApiContractPartialFindResult = z.infer<
  typeof AlbumForUserForApiContractPartialFindResultSchema
>

export const AlbumOptionalFieldsSchema = z
  .enum([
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
  ])
  .meta({ ref: 'AlbumOptionalFields' })

export type AlbumOptionalFields = z.infer<typeof AlbumOptionalFieldsSchema>

export const AlbumReviewContractSchema = z
  .strictObject({
    albumId: z.int32().exactOptional(),
    date: z.iso.datetime({ offset: true }).exactOptional(),
    id: z.int32().exactOptional(),
    languageCode: z.string().nullable().exactOptional(),
    text: z.string().nullable().exactOptional(),
    title: z.string().nullable().exactOptional(),
    user: UserForApiContractSchema.exactOptional(),
  })
  .meta({ ref: 'AlbumReviewContract' })

export type AlbumReviewContract = z.infer<typeof AlbumReviewContractSchema>

export const AlbumSortRuleSchema = z
  .enum([
    'None',
    'Name',
    'ReleaseDate',
    'ReleaseDateWithNulls',
    'AdditionDate',
    'RatingAverage',
    'RatingTotal',
    'NameThenReleaseDate',
    'CollectionCount',
  ])
  .meta({ ref: 'AlbumSortRule' })

export type AlbumSortRule = z.infer<typeof AlbumSortRuleSchema>

export const ArtistAlbumParticipationStatusSchema = z
  .enum(['Everything', 'OnlyMainAlbums', 'OnlyCollaborations'])
  .meta({ ref: 'ArtistAlbumParticipationStatus' })

export type ArtistAlbumParticipationStatus = z.infer<typeof ArtistAlbumParticipationStatusSchema>

export const ArtistLinkTypeSchema = z
  .enum(['CharacterDesigner', 'Group', 'Illustrator', 'Manager', 'VoiceProvider'])
  .meta({ ref: 'ArtistLinkType' })

export type ArtistLinkType = z.infer<typeof ArtistLinkTypeSchema>

export const ArtistForArtistForApiContractSchema = z
  .strictObject({
    artist: ArtistContractSchema.exactOptional(),
    linkType: ArtistLinkTypeSchema.exactOptional(),
  })
  .meta({ ref: 'ArtistForArtistForApiContract' })

export type ArtistForArtistForApiContract = z.infer<typeof ArtistForArtistForApiContractSchema>

export const ArtistRelationsForApiSchema = z
  .strictObject({
    latestAlbums: z.array(AlbumForApiContractSchema).nullable().exactOptional(),
    latestEvents: z.array(ReleaseEventForApiContractSchema).nullable().exactOptional(),
    latestSongs: z.array(SongForApiContractSchema).nullable().exactOptional(),
    popularAlbums: z.array(AlbumForApiContractSchema).nullable().exactOptional(),
    popularSongs: z.array(SongForApiContractSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'ArtistRelationsForApi' })

export type ArtistRelationsForApi = z.infer<typeof ArtistRelationsForApiSchema>

export const ArtistForApiContractSchema = z
  .strictObject({
    additionalNames: z.string().nullable().exactOptional(),
    artistLinks: z.array(ArtistForArtistForApiContractSchema).nullable().exactOptional(),
    artistLinksReverse: z.array(ArtistForArtistForApiContractSchema).nullable().exactOptional(),
    artistType: ArtistTypeSchema.exactOptional(),
    baseVoicebank: ArtistContractSchema.exactOptional(),
    createDate: z.iso.datetime({ offset: true }).exactOptional(),
    defaultName: z.string().nullable().exactOptional(),
    defaultNameLanguage: ContentLanguageSelectionSchema.exactOptional(),
    deleted: z.boolean().exactOptional(),
    description: z.string().nullable().exactOptional(),
    id: z.int32().exactOptional(),
    mainPicture: EntryThumbForApiContractSchema.exactOptional(),
    mergedTo: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    names: z.array(LocalizedStringContractSchema).nullable().exactOptional(),
    pictureMime: z.string().nullable().exactOptional(),
    relations: ArtistRelationsForApiSchema.exactOptional(),
    releaseDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    status: EntryStatusSchema.exactOptional(),
    tags: z.array(TagUsageForApiContractSchema).nullable().exactOptional(),
    version: z.int32().exactOptional(),
    webLinks: z.array(WebLinkForApiContractSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'ArtistForApiContract' })

export type ArtistForApiContract = z.infer<typeof ArtistForApiContractSchema>

export const ArtistForApiContractPartialFindResultSchema = z
  .strictObject({
    items: z.array(ArtistForApiContractSchema).nullable().exactOptional(),
    term: z.string().nullable().exactOptional(),
    totalCount: z.int32().exactOptional(),
  })
  .meta({ ref: 'ArtistForApiContractPartialFindResult' })

export type ArtistForApiContractPartialFindResult = z.infer<
  typeof ArtistForApiContractPartialFindResultSchema
>

export const ArtistForUserForApiContractSchema = z
  .strictObject({
    artist: ArtistForApiContractSchema.exactOptional(),
    id: z.int32().exactOptional(),
  })
  .meta({ ref: 'ArtistForUserForApiContract' })

export type ArtistForUserForApiContract = z.infer<typeof ArtistForUserForApiContractSchema>

export const ArtistForUserForApiContractPartialFindResultSchema = z
  .strictObject({
    items: z.array(ArtistForUserForApiContractSchema).nullable().exactOptional(),
    term: z.string().nullable().exactOptional(),
    totalCount: z.int32().exactOptional(),
  })
  .meta({ ref: 'ArtistForUserForApiContractPartialFindResult' })

export type ArtistForUserForApiContractPartialFindResult = z.infer<
  typeof ArtistForUserForApiContractPartialFindResultSchema
>

export const ArtistOptionalFieldsSchema = z
  .enum([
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
  ])
  .meta({ ref: 'ArtistOptionalFields' })

export type ArtistOptionalFields = z.infer<typeof ArtistOptionalFieldsSchema>

export const ArtistRelationsFieldsSchema = z
  .enum([
    'None',
    'LatestAlbums',
    'LatestEvents',
    'LatestSongs',
    'PopularAlbums',
    'PopularSongs',
    'All',
  ])
  .meta({ ref: 'ArtistRelationsFields' })

export type ArtistRelationsFields = z.infer<typeof ArtistRelationsFieldsSchema>

export const ArtistSortRuleSchema = z
  .enum([
    'None',
    'Name',
    'AdditionDate',
    'AdditionDateAsc',
    'ReleaseDate',
    'SongCount',
    'SongRating',
    'FollowerCount',
    'ArtistType',
  ])
  .meta({ ref: 'ArtistSortRule' })

export type ArtistSortRule = z.infer<typeof ArtistSortRuleSchema>

export const CommentForApiContractSchema = z
  .strictObject({
    author: UserForApiContractSchema.exactOptional(),
    authorName: z.string().nullable().exactOptional(),
    created: z.iso.datetime({ offset: true }).exactOptional(),
    entry: EntryForApiContractSchema.exactOptional(),
    id: z.int32().exactOptional(),
    message: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'CommentForApiContract' })

export type CommentForApiContract = z.infer<typeof CommentForApiContractSchema>

export const CommentForApiContractPartialFindResultSchema = z
  .strictObject({
    items: z.array(CommentForApiContractSchema).nullable().exactOptional(),
    term: z.string().nullable().exactOptional(),
    totalCount: z.int32().exactOptional(),
  })
  .meta({ ref: 'CommentForApiContractPartialFindResult' })

export type CommentForApiContractPartialFindResult = z.infer<
  typeof CommentForApiContractPartialFindResultSchema
>

export const CommentOptionalFieldsSchema = z
  .enum(['None', 'Entry'])
  .meta({ ref: 'CommentOptionalFields' })

export type CommentOptionalFields = z.infer<typeof CommentOptionalFieldsSchema>

export const CommentSortRuleSchema = z
  .enum(['CreateDateDescending', 'CreateDate'])
  .meta({ ref: 'CommentSortRule' })

export type CommentSortRule = z.infer<typeof CommentSortRuleSchema>

export const ContentLanguagePreferenceSchema = z
  .enum(['Default', 'Japanese', 'Romaji', 'English'])
  .meta({ ref: 'ContentLanguagePreference' })

export type ContentLanguagePreference = z.infer<typeof ContentLanguagePreferenceSchema>

export const UserReportTypeSchema = z
  .enum(['MaliciousIP', 'Spamming', 'RemovePermissions', 'Other'])
  .meta({ ref: 'UserReportType' })

export type UserReportType = z.infer<typeof UserReportTypeSchema>

export const CreateReportModelSchema = z
  .strictObject({
    reason: z.string().nullable().exactOptional(),
    reportType: UserReportTypeSchema.exactOptional(),
  })
  .meta({ ref: 'CreateReportModel' })

export type CreateReportModel = z.infer<typeof CreateReportModelSchema>

export const DiscussionFolderContractSchema = z
  .strictObject({
    description: z.string().nullable().exactOptional(),
    id: z.int32().exactOptional(),
    lastTopicAuthor: UserForApiContractSchema.exactOptional(),
    lastTopicDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
    topicCount: z.int32().exactOptional(),
  })
  .meta({ ref: 'DiscussionFolderContract' })

export type DiscussionFolderContract = z.infer<typeof DiscussionFolderContractSchema>

export const DiscussionFolderOptionalFieldsSchema = z
  .enum(['None', 'LastTopic', 'TopicCount'])
  .meta({ ref: 'DiscussionFolderOptionalFields' })

export type DiscussionFolderOptionalFields = z.infer<typeof DiscussionFolderOptionalFieldsSchema>

export const DiscussionTopicContractSchema = z
  .strictObject({
    author: UserForApiContractSchema.exactOptional(),
    commentCount: z.int32().exactOptional(),
    comments: z.array(CommentForApiContractSchema).nullable().exactOptional(),
    content: z.string().nullable().exactOptional(),
    created: z.iso.datetime({ offset: true }).exactOptional(),
    folderId: z.int32().exactOptional(),
    id: z.int32().exactOptional(),
    lastComment: CommentForApiContractSchema.exactOptional(),
    locked: z.boolean().exactOptional(),
    name: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'DiscussionTopicContract' })

export type DiscussionTopicContract = z.infer<typeof DiscussionTopicContractSchema>

export const DiscussionTopicContractPartialFindResultSchema = z
  .strictObject({
    items: z.array(DiscussionTopicContractSchema).nullable().exactOptional(),
    term: z.string().nullable().exactOptional(),
    totalCount: z.int32().exactOptional(),
  })
  .meta({ ref: 'DiscussionTopicContractPartialFindResult' })

export type DiscussionTopicContractPartialFindResult = z.infer<
  typeof DiscussionTopicContractPartialFindResultSchema
>

export const DiscussionTopicOptionalFieldsSchema = z
  .enum(['None', 'Comments', 'CommentCount', 'Content', 'LastComment', 'All'])
  .meta({ ref: 'DiscussionTopicOptionalFields' })

export type DiscussionTopicOptionalFields = z.infer<typeof DiscussionTopicOptionalFieldsSchema>

export const DiscussionTopicSortRuleSchema = z
  .enum(['None', 'Name', 'DateCreated', 'LastCommentDate'])
  .meta({ ref: 'DiscussionTopicSortRule' })

export type DiscussionTopicSortRule = z.infer<typeof DiscussionTopicSortRuleSchema>

export const DistanceUnitSchema = z.enum(['Kilometers', 'Miles']).meta({ ref: 'DistanceUnit' })

export type DistanceUnit = z.infer<typeof DistanceUnitSchema>

export const EnglishTranslatedStringContractSchema = z
  .strictObject({
    english: z.string().nullable().exactOptional(),
    original: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'EnglishTranslatedStringContract' })

export type EnglishTranslatedStringContract = z.infer<typeof EnglishTranslatedStringContractSchema>

export const EntryEditDataContractSchema = z
  .strictObject({
    time: z.iso.datetime({ offset: true }).exactOptional(),
    userId: z.int32().exactOptional(),
    userName: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'EntryEditDataContract' })

export type EntryEditDataContract = z.infer<typeof EntryEditDataContractSchema>

export const EntryForApiContractPartialFindResultSchema = z
  .strictObject({
    items: z.array(EntryForApiContractSchema).nullable().exactOptional(),
    term: z.string().nullable().exactOptional(),
    totalCount: z.int32().exactOptional(),
  })
  .meta({ ref: 'EntryForApiContractPartialFindResult' })

export type EntryForApiContractPartialFindResult = z.infer<
  typeof EntryForApiContractPartialFindResultSchema
>

export const EntryOptionalFieldsSchema = z
  .enum([
    'None',
    'AdditionalNames',
    'Description',
    'MainPicture',
    'Names',
    'PVs',
    'Tags',
    'WebLinks',
  ])
  .meta({ ref: 'EntryOptionalFields' })

export type EntryOptionalFields = z.infer<typeof EntryOptionalFieldsSchema>

export const EntrySortRuleSchema = z
  .enum(['None', 'Name', 'AdditionDate', 'ActivityDate'])
  .meta({ ref: 'EntrySortRule' })

export type EntrySortRule = z.infer<typeof EntrySortRuleSchema>

export const EntryTypesSchema = z
  .enum([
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
  ])
  .meta({ ref: 'EntryTypes' })

export type EntryTypes = z.infer<typeof EntryTypesSchema>

export const EventReportTypeSchema = z
  .enum(['InvalidInfo', 'Duplicate', 'Inappropriate', 'Other'])
  .meta({ ref: 'EventReportType' })

export type EventReportType = z.infer<typeof EventReportTypeSchema>

export const EventSortRuleSchema = z
  .enum(['None', 'Name', 'Date', 'AdditionDate', 'SeriesName', 'VenueName'])
  .meta({ ref: 'EventSortRule' })

export type EventSortRule = z.infer<typeof EventSortRuleSchema>

export const LocalizedStringWithIdContractSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    language: ContentLanguageSelectionSchema.exactOptional(),
    value: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'LocalizedStringWithIdContract' })

export type LocalizedStringWithIdContract = z.infer<typeof LocalizedStringWithIdContractSchema>

export const LogicalGroupingSchema = z.enum(['And', 'Or']).meta({ ref: 'LogicalGrouping' })

export type LogicalGrouping = z.infer<typeof LogicalGroupingSchema>

export const NameMatchModeSchema = z
  .enum(['Auto', 'Partial', 'StartsWith', 'Exact', 'Words'])
  .meta({ ref: 'NameMatchMode' })

export type NameMatchMode = z.infer<typeof NameMatchModeSchema>

export const SongContractSchema = z
  .strictObject({
    additionalNames: z.string().nullable().exactOptional(),
    artistString: z.string().nullable().exactOptional(),
    createDate: z.iso.datetime({ offset: true }).exactOptional(),
    deleted: z.boolean().exactOptional(),
    favoritedTimes: z.int32().exactOptional(),
    id: z.int32().exactOptional(),
    lengthSeconds: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    nicoId: z.string().nullable().exactOptional(),
    publishDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    pvServices: PVServicesSchema.exactOptional(),
    ratingScore: z.int32().exactOptional(),
    songType: SongTypeSchema.exactOptional(),
    status: EntryStatusSchema.exactOptional(),
    thumbUrl: z.string().nullable().exactOptional(),
    version: z.int32().exactOptional(),
  })
  .meta({ ref: 'SongContract' })

export type SongContract = z.infer<typeof SongContractSchema>

export const PVForSongContractSchema = z
  .strictObject({
    author: z.string().nullable().exactOptional(),
    createdBy: z.int32().nullable().exactOptional(),
    disabled: z.boolean().exactOptional(),
    extendedMetadata: PVExtendedMetadataSchema.exactOptional(),
    id: z.int32().exactOptional(),
    length: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    publishDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    pvId: z.string().nullable().exactOptional(),
    pvType: PVTypeSchema.exactOptional(),
    service: PVServiceSchema.exactOptional(),
    song: SongContractSchema.exactOptional(),
    thumbUrl: z.string().nullable().exactOptional(),
    url: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'PVForSongContract' })

export type PVForSongContract = z.infer<typeof PVForSongContractSchema>

export const PVForSongContractPartialFindResultSchema = z
  .strictObject({
    items: z.array(PVForSongContractSchema).nullable().exactOptional(),
    term: z.string().nullable().exactOptional(),
    totalCount: z.int32().exactOptional(),
  })
  .meta({ ref: 'PVForSongContractPartialFindResult' })

export type PVForSongContractPartialFindResult = z.infer<
  typeof PVForSongContractPartialFindResultSchema
>

export const PurchaseStatusesSchema = z
  .enum(['Nothing', 'Wishlisted', 'Ordered', 'Owned', 'All'])
  .meta({ ref: 'PurchaseStatuses' })

export type PurchaseStatuses = z.infer<typeof PurchaseStatusesSchema>

export const RatedSongForUserForApiContractSchema = z
  .strictObject({
    date: z.iso.datetime({ offset: true }).exactOptional(),
    rating: SongVoteRatingSchema.exactOptional(),
    song: SongForApiContractSchema.exactOptional(),
    user: UserForApiContractSchema.exactOptional(),
  })
  .meta({ ref: 'RatedSongForUserForApiContract' })

export type RatedSongForUserForApiContract = z.infer<typeof RatedSongForUserForApiContractSchema>

export const RatedSongForUserForApiContractPartialFindResultSchema = z
  .strictObject({
    items: z.array(RatedSongForUserForApiContractSchema).nullable().exactOptional(),
    term: z.string().nullable().exactOptional(),
    totalCount: z.int32().exactOptional(),
  })
  .meta({ ref: 'RatedSongForUserForApiContractPartialFindResult' })

export type RatedSongForUserForApiContractPartialFindResult = z.infer<
  typeof RatedSongForUserForApiContractPartialFindResultSchema
>

export const RatedSongForUserSortRuleSchema = z
  .enum([
    'None',
    'Name',
    'AdditionDate',
    'PublishDate',
    'FavoritedTimes',
    'RatingScore',
    'RatingDate',
  ])
  .meta({ ref: 'RatedSongForUserSortRule' })

export type RatedSongForUserSortRule = z.infer<typeof RatedSongForUserSortRuleSchema>

export const RelatedSongsContractSchema = z
  .strictObject({
    artistMatches: z.array(SongForApiContractSchema).nullable().exactOptional(),
    likeMatches: z.array(SongForApiContractSchema).nullable().exactOptional(),
    tagMatches: z.array(SongForApiContractSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'RelatedSongsContract' })

export type RelatedSongsContract = z.infer<typeof RelatedSongsContractSchema>

export const ReleaseEventForApiContractPartialFindResultSchema = z
  .strictObject({
    items: z.array(ReleaseEventForApiContractSchema).nullable().exactOptional(),
    term: z.string().nullable().exactOptional(),
    totalCount: z.int32().exactOptional(),
  })
  .meta({ ref: 'ReleaseEventForApiContractPartialFindResult' })

export type ReleaseEventForApiContractPartialFindResult = z.infer<
  typeof ReleaseEventForApiContractPartialFindResultSchema
>

export const ReleaseEventOptionalFieldsSchema = z
  .enum([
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
  ])
  .meta({ ref: 'ReleaseEventOptionalFields' })

export type ReleaseEventOptionalFields = z.infer<typeof ReleaseEventOptionalFieldsSchema>

export const ReleaseEventSeriesForApiContractSchema = z
  .strictObject({
    additionalNames: z.string().nullable().exactOptional(),
    category: EventCategorySchema.exactOptional(),
    description: z.string().nullable().exactOptional(),
    events: z.array(ReleaseEventForApiContractSchema).nullable().exactOptional(),
    id: z.int32().exactOptional(),
    mainPicture: EntryThumbForApiContractSchema.exactOptional(),
    name: z.string().nullable().exactOptional(),
    names: z.array(LocalizedStringContractSchema).nullable().exactOptional(),
    status: EntryStatusSchema.exactOptional(),
    urlSlug: z.string().nullable().exactOptional(),
    version: z.int32().exactOptional(),
    webLinks: z.array(WebLinkForApiContractSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'ReleaseEventSeriesForApiContract' })

export type ReleaseEventSeriesForApiContract = z.infer<
  typeof ReleaseEventSeriesForApiContractSchema
>

export const ReleaseEventSeriesForApiContractPartialFindResultSchema = z
  .strictObject({
    items: z.array(ReleaseEventSeriesForApiContractSchema).nullable().exactOptional(),
    term: z.string().nullable().exactOptional(),
    totalCount: z.int32().exactOptional(),
  })
  .meta({ ref: 'ReleaseEventSeriesForApiContractPartialFindResult' })

export type ReleaseEventSeriesForApiContractPartialFindResult = z.infer<
  typeof ReleaseEventSeriesForApiContractPartialFindResultSchema
>

export const ReleaseEventSeriesForEditForApiContractSchema = z
  .strictObject({
    category: EventCategorySchema.exactOptional(),
    defaultNameLanguage: ContentLanguageSelectionSchema.exactOptional(),
    deleted: z.boolean().exactOptional(),
    description: z.string().nullable().exactOptional(),
    id: z.int32().exactOptional(),
    mainPicture: EntryThumbForApiContractSchema.exactOptional(),
    name: z.string().nullable().exactOptional(),
    names: z.array(LocalizedStringWithIdContractSchema).nullable().exactOptional(),
    status: EntryStatusSchema.exactOptional(),
    webLinks: z.array(WebLinkForApiContractSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'ReleaseEventSeriesForEditForApiContract' })

export type ReleaseEventSeriesForEditForApiContract = z.infer<
  typeof ReleaseEventSeriesForEditForApiContractSchema
>

export const ReleaseEventSeriesOptionalFieldsSchema = z
  .enum(['None', 'AdditionalNames', 'Description', 'Events', 'MainPicture', 'Names', 'WebLinks'])
  .meta({ ref: 'ReleaseEventSeriesOptionalFields' })

export type ReleaseEventSeriesOptionalFields = z.infer<
  typeof ReleaseEventSeriesOptionalFieldsSchema
>

export const SongForApiContractPartialFindResultSchema = z
  .strictObject({
    items: z.array(SongForApiContractSchema).nullable().exactOptional(),
    term: z.string().nullable().exactOptional(),
    totalCount: z.int32().exactOptional(),
  })
  .meta({ ref: 'SongForApiContractPartialFindResult' })

export type SongForApiContractPartialFindResult = z.infer<
  typeof SongForApiContractPartialFindResultSchema
>

export const SongInListEditContractSchema = z
  .strictObject({
    notes: z.string().nullable().exactOptional(),
    order: z.int32().exactOptional(),
    song: SongForApiContractSchema.exactOptional(),
    songInListId: z.int32().exactOptional(),
  })
  .meta({ ref: 'SongInListEditContract' })

export type SongInListEditContract = z.infer<typeof SongInListEditContractSchema>

export const SongInListForApiContractSchema = z
  .strictObject({
    notes: z.string().nullable().exactOptional(),
    order: z.int32().exactOptional(),
    song: SongForApiContractSchema.exactOptional(),
  })
  .meta({ ref: 'SongInListForApiContract' })

export type SongInListForApiContract = z.infer<typeof SongInListForApiContractSchema>

export const SongInListForApiContractPartialFindResultSchema = z
  .strictObject({
    items: z.array(SongInListForApiContractSchema).nullable().exactOptional(),
    term: z.string().nullable().exactOptional(),
    totalCount: z.int32().exactOptional(),
  })
  .meta({ ref: 'SongInListForApiContractPartialFindResult' })

export type SongInListForApiContractPartialFindResult = z.infer<
  typeof SongInListForApiContractPartialFindResultSchema
>

export const SongListForApiContractSchema = z
  .strictObject({
    author: UserForApiContractSchema.exactOptional(),
    deleted: z.boolean().exactOptional(),
    description: z.string().nullable().exactOptional(),
    eventDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    events: z.array(ReleaseEventForApiContractSchema).nullable().exactOptional(),
    featuredCategory: SongListFeaturedCategorySchema.exactOptional(),
    id: z.int32().exactOptional(),
    latestComments: z.array(CommentForApiContractSchema).nullable().exactOptional(),
    mainPicture: EntryThumbForApiContractSchema.exactOptional(),
    name: z.string().nullable().exactOptional(),
    status: EntryStatusSchema.exactOptional(),
    tags: z.array(TagUsageForApiContractSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'SongListForApiContract' })

export type SongListForApiContract = z.infer<typeof SongListForApiContractSchema>

export const SongListForApiContractPartialFindResultSchema = z
  .strictObject({
    items: z.array(SongListForApiContractSchema).nullable().exactOptional(),
    term: z.string().nullable().exactOptional(),
    totalCount: z.int32().exactOptional(),
  })
  .meta({ ref: 'SongListForApiContractPartialFindResult' })

export type SongListForApiContractPartialFindResult = z.infer<
  typeof SongListForApiContractPartialFindResultSchema
>

export const SongListForEditForApiContractSchema = z
  .strictObject({
    deleted: z.boolean().exactOptional(),
    description: z.string().nullable().exactOptional(),
    eventDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    featuredCategory: SongListFeaturedCategorySchema.exactOptional(),
    id: z.int32().exactOptional(),
    mainPicture: EntryThumbForApiContractSchema.exactOptional(),
    name: z.string().nullable().exactOptional(),
    songLinks: z.array(SongInListEditContractSchema).nullable().exactOptional(),
    status: EntryStatusSchema.exactOptional(),
    updateNotes: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'SongListForEditForApiContract' })

export type SongListForEditForApiContract = z.infer<typeof SongListForEditForApiContractSchema>

export const SongListOptionalFieldsSchema = z
  .enum(['None', 'Description', 'Events', 'MainPicture', 'Tags'])
  .meta({ ref: 'SongListOptionalFields' })

export type SongListOptionalFields = z.infer<typeof SongListOptionalFieldsSchema>

export const SongListSortRuleSchema = z
  .enum(['None', 'Name', 'Date', 'CreateDate'])
  .meta({ ref: 'SongListSortRule' })

export type SongListSortRule = z.infer<typeof SongListSortRuleSchema>

export const SongOptionalFieldsSchema = z
  .enum([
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
  ])
  .meta({ ref: 'SongOptionalFields' })

export type SongOptionalFields = z.infer<typeof SongOptionalFieldsSchema>

export const SongRatingContractSchema = z
  .strictObject({ rating: SongVoteRatingSchema.exactOptional() })
  .meta({ ref: 'SongRatingContract' })

export type SongRatingContract = z.infer<typeof SongRatingContractSchema>

export const SongSortRuleSchema = z
  .enum([
    'None',
    'Name',
    'AdditionDate',
    'PublishDate',
    'FavoritedTimes',
    'RatingScore',
    'TagUsageCount',
    'SongType',
  ])
  .meta({ ref: 'SongSortRule' })

export type SongSortRule = z.infer<typeof SongSortRuleSchema>

export const SongVocalistSelectionSchema = z
  .enum(['Nothing', 'Vocaloid', 'UTAU', 'Other'])
  .meta({ ref: 'SongVocalistSelection' })

export type SongVocalistSelection = z.infer<typeof SongVocalistSelectionSchema>

export const SortDirectionSchema = z
  .enum(['Ascending', 'Descending'])
  .meta({ ref: 'SortDirection' })

export type SortDirection = z.infer<typeof SortDirectionSchema>

export const TagForApiContractSchema = z
  .strictObject({
    additionalNames: z.string().nullable().exactOptional(),
    aliasedTo: TagBaseContractSchema.exactOptional(),
    categoryName: z.string().nullable().exactOptional(),
    createDate: z.iso.datetime({ offset: true }).exactOptional(),
    defaultNameLanguage: ContentLanguageSelectionSchema.exactOptional(),
    description: z.string().nullable().exactOptional(),
    id: z.int32().exactOptional(),
    mainPicture: EntryThumbForApiContractSchema.exactOptional(),
    name: z.string().nullable().exactOptional(),
    names: z.array(LocalizedStringWithIdContractSchema).nullable().exactOptional(),
    parent: TagBaseContractSchema.exactOptional(),
    relatedTags: z.array(TagBaseContractSchema).nullable().exactOptional(),
    status: EntryStatusSchema.exactOptional(),
    targets: z.int32().exactOptional(),
    translatedDescription: EnglishTranslatedStringContractSchema.exactOptional(),
    urlSlug: z.string().nullable().exactOptional(),
    usageCount: z.int32().exactOptional(),
    version: z.int32().exactOptional(),
    webLinks: z.array(WebLinkForApiContractSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'TagForApiContract' })

export type TagForApiContract = z.infer<typeof TagForApiContractSchema>

export const TagForApiContractPartialFindResultSchema = z
  .strictObject({
    items: z.array(TagForApiContractSchema).nullable().exactOptional(),
    term: z.string().nullable().exactOptional(),
    totalCount: z.int32().exactOptional(),
  })
  .meta({ ref: 'TagForApiContractPartialFindResult' })

export type TagForApiContractPartialFindResult = z.infer<
  typeof TagForApiContractPartialFindResultSchema
>

export const TagOptionalFieldsSchema = z
  .enum([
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
  ])
  .meta({ ref: 'TagOptionalFields' })

export type TagOptionalFields = z.infer<typeof TagOptionalFieldsSchema>

export const TagReportTypeSchema = z
  .enum(['InvalidInfo', 'Duplicate', 'Inappropriate', 'Other'])
  .meta({ ref: 'TagReportType' })

export type TagReportType = z.infer<typeof TagReportTypeSchema>

export const TagSortRuleSchema = z
  .enum(['Nothing', 'Name', 'AdditionDate', 'UsageCount'])
  .meta({ ref: 'TagSortRule' })

export type TagSortRule = z.infer<typeof TagSortRuleSchema>

export const TagTargetTypesSchema = z
  .enum([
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
  ])
  .meta({ ref: 'TagTargetTypes' })

export type TagTargetTypes = z.infer<typeof TagTargetTypesSchema>

export const TopSongsDateFilterTypeSchema = z
  .enum(['CreateDate', 'PublishDate', 'Popularity'])
  .meta({ ref: 'TopSongsDateFilterType' })

export type TopSongsDateFilterType = z.infer<typeof TopSongsDateFilterTypeSchema>

export const UserEventRelationshipTypeSchema = z
  .enum(['Interested', 'Attending'])
  .meta({ ref: 'UserEventRelationshipType' })

export type UserEventRelationshipType = z.infer<typeof UserEventRelationshipTypeSchema>

export const UserForApiContractPartialFindResultSchema = z
  .strictObject({
    items: z.array(UserForApiContractSchema).nullable().exactOptional(),
    term: z.string().nullable().exactOptional(),
    totalCount: z.int32().exactOptional(),
  })
  .meta({ ref: 'UserForApiContractPartialFindResult' })

export type UserForApiContractPartialFindResult = z.infer<
  typeof UserForApiContractPartialFindResultSchema
>

export const UserInboxTypeSchema = z
  .enum(['Nothing', 'Received', 'Sent', 'Notifications'])
  .meta({ ref: 'UserInboxType' })

export type UserInboxType = z.infer<typeof UserInboxTypeSchema>

export const UserMessageContractSchema = z
  .strictObject({
    body: z.string().nullable().exactOptional(),
    createdFormatted: z.string().nullable().exactOptional(),
    highPriority: z.boolean().exactOptional(),
    id: z.int32().exactOptional(),
    inbox: UserInboxTypeSchema.exactOptional(),
    read: z.boolean().exactOptional(),
    receiver: UserForApiContractSchema.exactOptional(),
    sender: UserForApiContractSchema.exactOptional(),
    subject: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'UserMessageContract' })

export type UserMessageContract = z.infer<typeof UserMessageContractSchema>

export const UserMessageContractPartialFindResultSchema = z
  .strictObject({
    items: z.array(UserMessageContractSchema).nullable().exactOptional(),
    term: z.string().nullable().exactOptional(),
    totalCount: z.int32().exactOptional(),
  })
  .meta({ ref: 'UserMessageContractPartialFindResult' })

export type UserMessageContractPartialFindResult = z.infer<
  typeof UserMessageContractPartialFindResultSchema
>

export const UserOptionalFieldsSchema = z
  .enum(['None', 'KnownLanguages', 'MainPicture', 'OldUsernames'])
  .meta({ ref: 'UserOptionalFields' })

export type UserOptionalFields = z.infer<typeof UserOptionalFieldsSchema>

export const UserSortRuleSchema = z
  .enum(['RegisterDate', 'Name', 'Group'])
  .meta({ ref: 'UserSortRule' })

export type UserSortRule = z.infer<typeof UserSortRuleSchema>

export const VenueForApiContractPartialFindResultSchema = z
  .strictObject({
    items: z.array(VenueForApiContractSchema).nullable().exactOptional(),
    term: z.string().nullable().exactOptional(),
    totalCount: z.int32().exactOptional(),
  })
  .meta({ ref: 'VenueForApiContractPartialFindResult' })

export type VenueForApiContractPartialFindResult = z.infer<
  typeof VenueForApiContractPartialFindResultSchema
>

export const VenueOptionalFieldsSchema = z
  .enum(['None', 'AdditionalNames', 'Description', 'Events', 'Names', 'WebLinks'])
  .meta({ ref: 'VenueOptionalFields' })

export type VenueOptionalFields = z.infer<typeof VenueOptionalFieldsSchema>

export const VenueReportTypeSchema = z
  .enum(['InvalidInfo', 'Duplicate', 'Inappropriate', 'Other'])
  .meta({ ref: 'VenueReportType' })

export type VenueReportType = z.infer<typeof VenueReportTypeSchema>

export const VenueSortRuleSchema = z
  .enum(['None', 'Name', 'Distance'])
  .meta({ ref: 'VenueSortRule' })

export type VenueSortRule = z.infer<typeof VenueSortRuleSchema>
