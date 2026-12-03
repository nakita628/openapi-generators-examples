import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const UserGroupIdSchema = type(
  "'Nothing' | 'Limited' | 'Regular' | 'Trusted' | 'Moderator' | 'Admin'",
).configure({ ref: 'UserGroupId' })

export type UserGroupId = typeof UserGroupIdSchema.infer

export const UserLanguageProficiencySchema = type(
  "'Nothing' | 'Basics' | 'Intermediate' | 'Advanced' | 'Native'",
).configure({ ref: 'UserLanguageProficiency' })

export type UserLanguageProficiency = typeof UserLanguageProficiencySchema.infer

export const UserKnownLanguageContractSchema = type({
  'cultureCode?': 'string | null',
  'proficiency?': UserLanguageProficiencySchema,
  '+': 'reject',
}).configure({ ref: 'UserKnownLanguageContract' })

export type UserKnownLanguageContract = typeof UserKnownLanguageContractSchema.infer

export const EntryThumbForApiContractSchema = type({
  'mime?': 'string | null',
  'name?': 'string | null',
  'urlOriginal?': 'string | null',
  'urlSmallThumb?': 'string | null',
  'urlThumb?': 'string | null',
  'urlTinyThumb?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'EntryThumbForApiContract' })

export type EntryThumbForApiContract = typeof EntryThumbForApiContractSchema.infer

export const OldUsernameContractSchema = type({
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'oldName?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'OldUsernameContract' })

export type OldUsernameContract = typeof OldUsernameContractSchema.infer

export const UserForApiContractSchema = type({
  'active?': 'boolean',
  'groupId?': UserGroupIdSchema,
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'knownLanguages?': type(type(UserKnownLanguageContractSchema).array()).or('null'),
  'mainPicture?': EntryThumbForApiContractSchema,
  'memberSince?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'name?': 'string | null',
  'oldUsernames?': type(type(OldUsernameContractSchema).array()).or('null'),
  'verifiedArtist?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'UserForApiContract' })

export type UserForApiContract = typeof UserForApiContractSchema.infer

export const EntryStatusSchema = type("'Draft' | 'Finished' | 'Approved' | 'Locked'").configure({
  ref: 'EntryStatus',
})

export type EntryStatus = typeof EntryStatusSchema.infer

export const ArchivedObjectVersionForApiContractSchema = type({
  'agentName?': 'string | null',
  'anythingChanged?': 'boolean',
  'author?': UserForApiContractSchema,
  'changedFields?': 'string[] | null',
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'hidden?': 'boolean',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isSnapshot?': 'boolean',
  'notes?': 'string | null',
  'reason?': 'string | null',
  'status?': EntryStatusSchema,
  'version?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'ArchivedObjectVersionForApiContract' })

export type ArchivedObjectVersionForApiContract =
  typeof ArchivedObjectVersionForApiContractSchema.infer

export const EntryEditEventSchema = type(
  "'Created' | 'Updated' | 'Deleted' | 'Restored'",
).configure({ ref: 'EntryEditEvent' })

export type EntryEditEvent = typeof EntryEditEventSchema.infer

export const ArtistTypeSchema = type
  .enumerated(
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
  )
  .configure({ ref: 'ArtistType' })

export type ArtistType = typeof ArtistTypeSchema.infer

export const ContentLanguageSelectionSchema = type(
  "'Unspecified' | 'Japanese' | 'Romaji' | 'English'",
).configure({ ref: 'ContentLanguageSelection' })

export type ContentLanguageSelection = typeof ContentLanguageSelectionSchema.infer

export const DiscTypeSchema = type(
  "'Unknown' | 'Album' | 'Single' | 'EP' | 'SplitAlbum' | 'Compilation' | 'Video' | 'Artbook' | 'Game' | 'Fanmade' | 'Instrumental' | 'Other'",
).configure({ ref: 'DiscType' })

export type DiscType = typeof DiscTypeSchema.infer

export const EntryTypeSchema = type(
  "'Undefined' | 'Album' | 'Artist' | 'DiscussionTopic' | 'PV' | 'ReleaseEvent' | 'ReleaseEventSeries' | 'Song' | 'SongList' | 'Tag' | 'User' | 'Venue'",
).configure({ ref: 'EntryType' })

export type EntryType = typeof EntryTypeSchema.infer

export const EventCategorySchema = type(
  "'Unspecified' | 'AlbumRelease' | 'Anniversary' | 'Club' | 'Concert' | 'Contest' | 'Convention' | 'Other' | 'Festival'",
).configure({ ref: 'EventCategory' })

export type EventCategory = typeof EventCategorySchema.infer

export const LocalizedStringContractSchema = type({
  'language?': ContentLanguageSelectionSchema,
  'value?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'LocalizedStringContract' })

export type LocalizedStringContract = typeof LocalizedStringContractSchema.infer

export const PVExtendedMetadataSchema = type({ 'json?': 'string | null', '+': 'reject' }).configure(
  { ref: 'PVExtendedMetadata' },
)

export type PVExtendedMetadata = typeof PVExtendedMetadataSchema.infer

export const PVTypeSchema = type("'Original' | 'Reprint' | 'Other'").configure({ ref: 'PVType' })

export type PVType = typeof PVTypeSchema.infer

export const PVServiceSchema = type(
  "'NicoNicoDouga' | 'Youtube' | 'SoundCloud' | 'Vimeo' | 'Piapro' | 'Bilibili' | 'File' | 'LocalFile' | 'Creofuga' | 'Bandcamp'",
).configure({ ref: 'PVService' })

export type PVService = typeof PVServiceSchema.infer

export const PVContractSchema = type({
  'author?': 'string | null',
  'createdBy?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'disabled?': 'boolean',
  'extendedMetadata?': PVExtendedMetadataSchema,
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'length?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'publishDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'pvId?': 'string | null',
  'pvType?': PVTypeSchema,
  'service?': PVServiceSchema,
  'thumbUrl?': 'string | null',
  'url?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'PVContract' })

export type PVContract = typeof PVContractSchema.infer

export const SongListFeaturedCategorySchema = type(
  "'Nothing' | 'Concerts' | 'VocaloidRanking' | 'Pools' | 'Other'",
).configure({ ref: 'SongListFeaturedCategory' })

export type SongListFeaturedCategory = typeof SongListFeaturedCategorySchema.infer

export const SongTypeSchema = type(
  "'Unspecified' | 'Original' | 'Remaster' | 'Remix' | 'Cover' | 'Arrangement' | 'Instrumental' | 'Mashup' | 'MusicPV' | 'DramaPV' | 'Live' | 'Illustration' | 'Other'",
).configure({ ref: 'SongType' })

export type SongType = typeof SongTypeSchema.infer

export const TagBaseContractSchema = type({
  'additionalNames?': 'string | null',
  'categoryName?': 'string | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'urlSlug?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'TagBaseContract' })

export type TagBaseContract = typeof TagBaseContractSchema.infer

export const TagUsageForApiContractSchema = type({
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'tag?': TagBaseContractSchema,
  '+': 'reject',
}).configure({ ref: 'TagUsageForApiContract' })

export type TagUsageForApiContract = typeof TagUsageForApiContractSchema.infer

export const WebLinkCategorySchema = type(
  "'Official' | 'Commercial' | 'Reference' | 'Other'",
).configure({ ref: 'WebLinkCategory' })

export type WebLinkCategory = typeof WebLinkCategorySchema.infer

export const ArchivedWebLinkContractSchema = type({
  'category?': WebLinkCategorySchema,
  'description?': 'string | null',
  'disabled?': 'boolean',
  'url?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'ArchivedWebLinkContract' })

export type ArchivedWebLinkContract = typeof ArchivedWebLinkContractSchema.infer

export const EntryForApiContractSchema = type({
  'activityDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'additionalNames?': 'string | null',
  'artistString?': 'string | null',
  'artistType?': ArtistTypeSchema,
  'createDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'defaultName?': 'string | null',
  'defaultNameLanguage?': ContentLanguageSelectionSchema,
  'description?': 'string | null',
  'discType?': DiscTypeSchema,
  'entryType?': EntryTypeSchema,
  'eventCategory?': EventCategorySchema,
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'mainPicture?': EntryThumbForApiContractSchema,
  'name?': 'string | null',
  'names?': type(type(LocalizedStringContractSchema).array()).or('null'),
  'pvs?': type(type(PVContractSchema).array()).or('null'),
  'releaseEventSeriesName?': 'string | null',
  'songListFeaturedCategory?': SongListFeaturedCategorySchema,
  'songType?': SongTypeSchema,
  'status?': EntryStatusSchema,
  'tagCategoryName?': 'string | null',
  'tags?': type(type(TagUsageForApiContractSchema).array()).or('null'),
  'urlSlug?': 'string | null',
  'version?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'webLinks?': type(type(ArchivedWebLinkContractSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'EntryForApiContract' })

export type EntryForApiContract = typeof EntryForApiContractSchema.infer

export const ActivityEntryForApiContractSchema = type({
  'archivedVersion?': ArchivedObjectVersionForApiContractSchema,
  'author?': UserForApiContractSchema,
  'createDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'editEvent?': EntryEditEventSchema,
  'entry?': EntryForApiContractSchema,
  '+': 'reject',
}).configure({ ref: 'ActivityEntryForApiContract' })

export type ActivityEntryForApiContract = typeof ActivityEntryForApiContractSchema.infer

export const ActivityEntryForApiContractPartialFindResultSchema = type({
  'items?': type(type(ActivityEntryForApiContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'ActivityEntryForApiContractPartialFindResult' })

export type ActivityEntryForApiContractPartialFindResult =
  typeof ActivityEntryForApiContractPartialFindResultSchema.infer

export const ActivityEntryOptionalFieldsSchema = type(
  "'None' | 'ArchivedVersion' | 'Entry'",
).configure({ ref: 'ActivityEntryOptionalFields' })

export type ActivityEntryOptionalFields = typeof ActivityEntryOptionalFieldsSchema.infer

export const ActivityEntrySortRuleSchema = type("'CreateDateDescending' | 'CreateDate'").configure({
  ref: 'ActivityEntrySortRule',
})

export type ActivityEntrySortRule = typeof ActivityEntrySortRuleSchema.infer

export const AdvancedFilterTypeSchema = type(
  "'Nothing' | 'ArtistType' | 'WebLink' | 'HasUserAccount' | 'RootVoicebank' | 'VoiceProvider' | 'HasStoreLink' | 'HasTracks' | 'NoCoverPicture' | 'HasAlbum' | 'HasOriginalMedia' | 'HasMedia' | 'HasMultipleVoicebanks' | 'HasPublishDate' | 'Lyrics' | 'LyricsContent'",
).configure({ ref: 'AdvancedFilterType' })

export type AdvancedFilterType = typeof AdvancedFilterTypeSchema.infer

export const AdvancedSearchFilterParamsSchema = type({
  'filterType?': AdvancedFilterTypeSchema,
  'negate?': 'boolean',
  'param?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'AdvancedSearchFilterParams' })

export type AdvancedSearchFilterParams = typeof AdvancedSearchFilterParamsSchema.infer

export const OptionalDateTimeContractSchema = type({
  'day?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'formatted?': 'string | null',
  'isEmpty?': 'boolean',
  'month?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'year?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
}).configure({ ref: 'OptionalDateTimeContract' })

export type OptionalDateTimeContract = typeof OptionalDateTimeContractSchema.infer

export const ArtistContractSchema = type({
  'additionalNames?': 'string | null',
  'artistType?': ArtistTypeSchema,
  'deleted?': 'boolean',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'pictureMime?': 'string | null',
  'releaseDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'status?': EntryStatusSchema,
  'version?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'ArtistContract' })

export type ArtistContract = typeof ArtistContractSchema.infer

export const ArtistEventRolesSchema = type(
  "'Default' | 'Dancer' | 'DJ' | 'Instrumentalist' | 'Organizer' | 'Promoter' | 'VJ' | 'Vocalist' | 'VoiceManipulator' | 'OtherPerformer' | 'Other'",
).configure({ ref: 'ArtistEventRoles' })

export type ArtistEventRoles = typeof ArtistEventRolesSchema.infer

export const ArtistForEventContractSchema = type({
  'artist?': ArtistContractSchema,
  'effectiveRoles?': ArtistEventRolesSchema,
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'roles?': ArtistEventRolesSchema,
  '+': 'reject',
}).configure({ ref: 'ArtistForEventContract' })

export type ArtistForEventContract = typeof ArtistForEventContractSchema.infer

export const WebLinkContractSchema = type({
  'category?': WebLinkCategorySchema,
  'description?': 'string | null',
  'descriptionOrUrl?': 'string | null',
  'disabled?': 'boolean',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'url?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'WebLinkContract' })

export type WebLinkContract = typeof WebLinkContractSchema.infer

export const ReleaseEventSeriesContractSchema = type({
  'additionalNames?': 'string | null',
  'category?': EventCategorySchema,
  'deleted?': 'boolean',
  'description?': 'string | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'pictureMime?': 'string | null',
  'status?': EntryStatusSchema,
  'urlSlug?': 'string | null',
  'version?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'webLinks?': type(type(WebLinkContractSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'ReleaseEventSeriesContract' })

export type ReleaseEventSeriesContract = typeof ReleaseEventSeriesContractSchema.infer

export const SongListBaseContractSchema = type({
  'featuredCategory?': SongListFeaturedCategorySchema,
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'SongListBaseContract' })

export type SongListBaseContract = typeof SongListBaseContractSchema.infer

export const OptionalGeoPointContractSchema = type({
  'formatted?': 'string | null',
  'hasValue?': 'boolean',
  'latitude?': 'number | null',
  'longitude?': 'number | null',
  '+': 'reject',
}).configure({ ref: 'OptionalGeoPointContract' })

export type OptionalGeoPointContract = typeof OptionalGeoPointContractSchema.infer

export const VenueContractSchema = type({
  'additionalNames?': 'string | null',
  'address?': 'string | null',
  'addressCountryCode?': 'string | null',
  'coordinates?': OptionalGeoPointContractSchema,
  'deleted?': 'boolean',
  'description?': 'string | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'status?': EntryStatusSchema,
  'version?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'webLinks?': type(type(WebLinkContractSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'VenueContract' })

export type VenueContract = typeof VenueContractSchema.infer

export const ReleaseEventContractSchema = type({
  'additionalNames?': 'string | null',
  'category?': EventCategorySchema,
  'customName?': 'boolean',
  'date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'deleted?': 'boolean',
  'description?': 'string | null',
  'endDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'hasVenueOrVenueName?': 'boolean',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'inheritedCategory?': EventCategorySchema,
  'name?': 'string | null',
  'pictureMime?': 'string | null',
  'series?': ReleaseEventSeriesContractSchema,
  'songList?': SongListBaseContractSchema,
  'status?': EntryStatusSchema,
  'urlSlug?': 'string | null',
  'venue?': VenueContractSchema,
  'venueName?': 'string | null',
  'version?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'ReleaseEventContract' })

export type ReleaseEventContract = typeof ReleaseEventContractSchema.infer

export const WebLinkForApiContractSchema = type({
  'category?': WebLinkCategorySchema,
  'description?': 'string | null',
  'descriptionOrUrl?': 'string | null',
  'disabled?': 'boolean',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'url?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'WebLinkForApiContract' })

export type WebLinkForApiContract = typeof WebLinkForApiContractSchema.infer

export const VenueForApiContractSchema = type({
  'additionalNames?': 'string | null',
  'address?': 'string | null',
  'addressCountryCode?': 'string | null',
  'coordinates?': OptionalGeoPointContractSchema,
  'deleted?': 'boolean',
  'description?': 'string | null',
  'events?': type(type(ReleaseEventContractSchema).array()).or('null'),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'names?': type(type(LocalizedStringContractSchema).array()).or('null'),
  'status?': EntryStatusSchema,
  'version?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'webLinks?': type(type(WebLinkForApiContractSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'VenueForApiContract' })

export type VenueForApiContract = typeof VenueForApiContractSchema.infer

export const ReleaseEventForApiContractSchema = type({
  'additionalNames?': 'string | null',
  'artists?': type(type(ArtistForEventContractSchema).array()).or('null'),
  'category?': EventCategorySchema,
  'date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'description?': 'string | null',
  'endDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'mainPicture?': EntryThumbForApiContractSchema,
  'name?': 'string | null',
  'names?': type(type(LocalizedStringContractSchema).array()).or('null'),
  'pvs?': type(type(PVContractSchema).array()).or('null'),
  'series?': ReleaseEventSeriesContractSchema,
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'seriesNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seriesSuffix?': 'string | null',
  'songList?': SongListBaseContractSchema,
  'status?': EntryStatusSchema,
  'tags?': type(type(TagUsageForApiContractSchema).array()).or('null'),
  'urlSlug?': 'string | null',
  'venue?': VenueForApiContractSchema,
  'venueName?': 'string | null',
  'version?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'webLinks?': type(type(WebLinkForApiContractSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'ReleaseEventForApiContract' })

export type ReleaseEventForApiContract = typeof ReleaseEventForApiContractSchema.infer

export const AlbumContractSchema = type({
  'additionalNames?': 'string | null',
  'artistString?': 'string | null',
  'coverPictureMime?': 'string | null',
  'createDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'deleted?': 'boolean',
  'discType?': DiscTypeSchema,
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'ratingAverage?': 'number',
  'ratingCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'releaseDate?': OptionalDateTimeContractSchema,
  'releaseEvent?': ReleaseEventForApiContractSchema,
  'status?': EntryStatusSchema,
  'version?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'AlbumContract' })

export type AlbumContract = typeof AlbumContractSchema.infer

export const DiscMediaTypeSchema = type("'Audio' | 'Video'").configure({ ref: 'DiscMediaType' })

export type DiscMediaType = typeof DiscMediaTypeSchema.infer

export const AlbumDiscPropertiesContractSchema = type({
  'discNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'mediaType?': DiscMediaTypeSchema,
  'name?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'AlbumDiscPropertiesContract' })

export type AlbumDiscPropertiesContract = typeof AlbumDiscPropertiesContractSchema.infer

export const ArtistCategoriesSchema = type(
  "'Nothing' | 'Vocalist' | 'Producer' | 'Animator' | 'Label' | 'Circle' | 'Other' | 'Band' | 'Illustrator' | 'Subject'",
).configure({ ref: 'ArtistCategories' })

export type ArtistCategories = typeof ArtistCategoriesSchema.infer

export const ArtistRolesSchema = type
  .enumerated(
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
  )
  .configure({ ref: 'ArtistRoles' })

export type ArtistRoles = typeof ArtistRolesSchema.infer

export const ArtistForAlbumForApiContractSchema = type({
  'artist?': ArtistContractSchema,
  'categories?': ArtistCategoriesSchema,
  'effectiveRoles?': ArtistRolesSchema,
  'isSupport?': 'boolean',
  'name?': 'string | null',
  'roles?': ArtistRolesSchema,
  '+': 'reject',
}).configure({ ref: 'ArtistForAlbumForApiContract' })

export type ArtistForAlbumForApiContract = typeof ArtistForAlbumForApiContractSchema.infer

export const AlbumIdentifierContractSchema = type({
  'value?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'AlbumIdentifierContract' })

export type AlbumIdentifierContract = typeof AlbumIdentifierContractSchema.infer

export const SongVoteRatingSchema = type("'Nothing' | 'Dislike' | 'Like' | 'Favorite'").configure({
  ref: 'SongVoteRating',
})

export type SongVoteRating = typeof SongVoteRatingSchema.infer

export const ArtistForSongContractSchema = type({
  'artist?': ArtistContractSchema,
  'categories?': ArtistCategoriesSchema,
  'effectiveRoles?': ArtistRolesSchema,
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isCustomName?': 'boolean',
  'isSupport?': 'boolean',
  'name?': 'string | null',
  'roles?': ArtistRolesSchema,
  '+': 'reject',
}).configure({ ref: 'ArtistForSongContract' })

export type ArtistForSongContract = typeof ArtistForSongContractSchema.infer

export const TranslationTypeSchema = type("'Original' | 'Romanized' | 'Translation'").configure({
  ref: 'TranslationType',
})

export type TranslationType = typeof TranslationTypeSchema.infer

export const LyricsForSongContractSchema = type({
  'cultureCode?': 'string | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'source?': 'string | null',
  'translationType?': TranslationTypeSchema,
  'url?': 'string | null',
  'value?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'LyricsForSongContract' })

export type LyricsForSongContract = typeof LyricsForSongContractSchema.infer

export const PVServicesSchema = type(
  "'Nothing' | 'NicoNicoDouga' | 'Youtube' | 'SoundCloud' | 'Vimeo' | 'Piapro' | 'Bilibili' | 'File' | 'LocalFile' | 'Creofuga' | 'Bandcamp'",
).configure({ ref: 'PVServices' })

export type PVServices = typeof PVServicesSchema.infer

export const SongForApiContractSchema = type({
  'additionalNames?': 'string | null',
  'albums?': type(type(AlbumContractSchema).array()).or('null'),
  'artistString?': 'string | null',
  'artists?': type(type(ArtistForSongContractSchema).array()).or('null'),
  'createDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'defaultName?': 'string | null',
  'defaultNameLanguage?': ContentLanguageSelectionSchema,
  'deleted?': 'boolean',
  'favoritedTimes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'lengthSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'lyrics?': type(type(LyricsForSongContractSchema).array()).or('null'),
  'mainPicture?': EntryThumbForApiContractSchema,
  'maxMilliBpm?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'mergedTo?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'minMilliBpm?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'name?': 'string | null',
  'names?': type(type(LocalizedStringContractSchema).array()).or('null'),
  'originalVersionId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'publishDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'pvServices?': PVServicesSchema,
  'pvs?': type(type(PVContractSchema).array()).or('null'),
  'ratingScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'releaseEvent?': ReleaseEventForApiContractSchema,
  'songType?': SongTypeSchema,
  'status?': EntryStatusSchema,
  'tags?': type(type(TagUsageForApiContractSchema).array()).or('null'),
  'thumbUrl?': 'string | null',
  'version?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'webLinks?': type(type(WebLinkForApiContractSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'SongForApiContract' })

export type SongForApiContract = typeof SongForApiContractSchema.infer

export const SongInAlbumForApiContractSchema = type({
  'discNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'rating?': SongVoteRatingSchema,
  'song?': SongForApiContractSchema,
  'trackNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'SongInAlbumForApiContract' })

export type SongInAlbumForApiContract = typeof SongInAlbumForApiContractSchema.infer

export const AlbumForApiContractSchema = type({
  'additionalNames?': 'string | null',
  'artistString?': 'string | null',
  'artists?': type(type(ArtistForAlbumForApiContractSchema).array()).or('null'),
  'barcode?': 'string | null',
  'catalogNumber?': 'string | null',
  'createDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'defaultName?': 'string | null',
  'defaultNameLanguage?': ContentLanguageSelectionSchema,
  'deleted?': 'boolean',
  'description?': 'string | null',
  'discType?': DiscTypeSchema,
  'discs?': type(type(AlbumDiscPropertiesContractSchema).array()).or('null'),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'identifiers?': type(type(AlbumIdentifierContractSchema).array()).or('null'),
  'mainPicture?': EntryThumbForApiContractSchema,
  'mergedTo?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'names?': type(type(LocalizedStringContractSchema).array()).or('null'),
  'pvs?': type(type(PVContractSchema).array()).or('null'),
  'ratingAverage?': 'number',
  'ratingCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'releaseDate?': OptionalDateTimeContractSchema,
  'releaseEvent?': ReleaseEventForApiContractSchema,
  'status?': EntryStatusSchema,
  'tags?': type(type(TagUsageForApiContractSchema).array()).or('null'),
  'tracks?': type(type(SongInAlbumForApiContractSchema).array()).or('null'),
  'version?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'webLinks?': type(type(WebLinkForApiContractSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'AlbumForApiContract' })

export type AlbumForApiContract = typeof AlbumForApiContractSchema.infer

export const AlbumForApiContractPartialFindResultSchema = type({
  'items?': type(type(AlbumForApiContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'AlbumForApiContractPartialFindResult' })

export type AlbumForApiContractPartialFindResult =
  typeof AlbumForApiContractPartialFindResultSchema.infer

export const MediaTypeSchema = type("'PhysicalDisc' | 'DigitalDownload' | 'Other'").configure({
  ref: 'MediaType',
})

export type MediaType = typeof MediaTypeSchema.infer

export const PurchaseStatusSchema = type(
  "'Nothing' | 'Wishlisted' | 'Ordered' | 'Owned'",
).configure({ ref: 'PurchaseStatus' })

export type PurchaseStatus = typeof PurchaseStatusSchema.infer

export const AlbumForUserForApiContractSchema = type({
  'album?': AlbumForApiContractSchema,
  'mediaType?': MediaTypeSchema,
  'purchaseStatus?': PurchaseStatusSchema,
  'rating?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'user?': UserForApiContractSchema,
  '+': 'reject',
}).configure({ ref: 'AlbumForUserForApiContract' })

export type AlbumForUserForApiContract = typeof AlbumForUserForApiContractSchema.infer

export const AlbumForUserForApiContractPartialFindResultSchema = type({
  'items?': type(type(AlbumForUserForApiContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'AlbumForUserForApiContractPartialFindResult' })

export type AlbumForUserForApiContractPartialFindResult =
  typeof AlbumForUserForApiContractPartialFindResultSchema.infer

export const AlbumOptionalFieldsSchema = type(
  "'None' | 'AdditionalNames' | 'Artists' | 'Description' | 'Discs' | 'Identifiers' | 'MainPicture' | 'Names' | 'PVs' | 'ReleaseEvent' | 'Tags' | 'Tracks' | 'WebLinks'",
).configure({ ref: 'AlbumOptionalFields' })

export type AlbumOptionalFields = typeof AlbumOptionalFieldsSchema.infer

export const AlbumReviewContractSchema = type({
  'albumId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'languageCode?': 'string | null',
  'text?': 'string | null',
  'title?': 'string | null',
  'user?': UserForApiContractSchema,
  '+': 'reject',
}).configure({ ref: 'AlbumReviewContract' })

export type AlbumReviewContract = typeof AlbumReviewContractSchema.infer

export const AlbumSortRuleSchema = type(
  "'None' | 'Name' | 'ReleaseDate' | 'ReleaseDateWithNulls' | 'AdditionDate' | 'RatingAverage' | 'RatingTotal' | 'NameThenReleaseDate' | 'CollectionCount'",
).configure({ ref: 'AlbumSortRule' })

export type AlbumSortRule = typeof AlbumSortRuleSchema.infer

export const ArtistAlbumParticipationStatusSchema = type(
  "'Everything' | 'OnlyMainAlbums' | 'OnlyCollaborations'",
).configure({ ref: 'ArtistAlbumParticipationStatus' })

export type ArtistAlbumParticipationStatus = typeof ArtistAlbumParticipationStatusSchema.infer

export const ArtistLinkTypeSchema = type(
  "'CharacterDesigner' | 'Group' | 'Illustrator' | 'Manager' | 'VoiceProvider'",
).configure({ ref: 'ArtistLinkType' })

export type ArtistLinkType = typeof ArtistLinkTypeSchema.infer

export const ArtistForArtistForApiContractSchema = type({
  'artist?': ArtistContractSchema,
  'linkType?': ArtistLinkTypeSchema,
  '+': 'reject',
}).configure({ ref: 'ArtistForArtistForApiContract' })

export type ArtistForArtistForApiContract = typeof ArtistForArtistForApiContractSchema.infer

export const ArtistRelationsForApiSchema = type({
  'latestAlbums?': type(type(AlbumForApiContractSchema).array()).or('null'),
  'latestEvents?': type(type(ReleaseEventForApiContractSchema).array()).or('null'),
  'latestSongs?': type(type(SongForApiContractSchema).array()).or('null'),
  'popularAlbums?': type(type(AlbumForApiContractSchema).array()).or('null'),
  'popularSongs?': type(type(SongForApiContractSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'ArtistRelationsForApi' })

export type ArtistRelationsForApi = typeof ArtistRelationsForApiSchema.infer

export const ArtistForApiContractSchema = type({
  'additionalNames?': 'string | null',
  'artistLinks?': type(type(ArtistForArtistForApiContractSchema).array()).or('null'),
  'artistLinksReverse?': type(type(ArtistForArtistForApiContractSchema).array()).or('null'),
  'artistType?': ArtistTypeSchema,
  'baseVoicebank?': ArtistContractSchema,
  'createDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'defaultName?': 'string | null',
  'defaultNameLanguage?': ContentLanguageSelectionSchema,
  'deleted?': 'boolean',
  'description?': 'string | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'mainPicture?': EntryThumbForApiContractSchema,
  'mergedTo?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'names?': type(type(LocalizedStringContractSchema).array()).or('null'),
  'pictureMime?': 'string | null',
  'relations?': ArtistRelationsForApiSchema,
  'releaseDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'status?': EntryStatusSchema,
  'tags?': type(type(TagUsageForApiContractSchema).array()).or('null'),
  'version?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'webLinks?': type(type(WebLinkForApiContractSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'ArtistForApiContract' })

export type ArtistForApiContract = typeof ArtistForApiContractSchema.infer

export const ArtistForApiContractPartialFindResultSchema = type({
  'items?': type(type(ArtistForApiContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'ArtistForApiContractPartialFindResult' })

export type ArtistForApiContractPartialFindResult =
  typeof ArtistForApiContractPartialFindResultSchema.infer

export const ArtistForUserForApiContractSchema = type({
  'artist?': ArtistForApiContractSchema,
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'ArtistForUserForApiContract' })

export type ArtistForUserForApiContract = typeof ArtistForUserForApiContractSchema.infer

export const ArtistForUserForApiContractPartialFindResultSchema = type({
  'items?': type(type(ArtistForUserForApiContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'ArtistForUserForApiContractPartialFindResult' })

export type ArtistForUserForApiContractPartialFindResult =
  typeof ArtistForUserForApiContractPartialFindResultSchema.infer

export const ArtistOptionalFieldsSchema = type(
  "'None' | 'AdditionalNames' | 'ArtistLinks' | 'ArtistLinksReverse' | 'BaseVoicebank' | 'Description' | 'MainPicture' | 'Names' | 'Tags' | 'WebLinks'",
).configure({ ref: 'ArtistOptionalFields' })

export type ArtistOptionalFields = typeof ArtistOptionalFieldsSchema.infer

export const ArtistRelationsFieldsSchema = type(
  "'None' | 'LatestAlbums' | 'LatestEvents' | 'LatestSongs' | 'PopularAlbums' | 'PopularSongs' | 'All'",
).configure({ ref: 'ArtistRelationsFields' })

export type ArtistRelationsFields = typeof ArtistRelationsFieldsSchema.infer

export const ArtistSortRuleSchema = type(
  "'None' | 'Name' | 'AdditionDate' | 'AdditionDateAsc' | 'ReleaseDate' | 'SongCount' | 'SongRating' | 'FollowerCount' | 'ArtistType'",
).configure({ ref: 'ArtistSortRule' })

export type ArtistSortRule = typeof ArtistSortRuleSchema.infer

export const CommentForApiContractSchema = type({
  'author?': UserForApiContractSchema,
  'authorName?': 'string | null',
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'entry?': EntryForApiContractSchema,
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'message?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'CommentForApiContract' })

export type CommentForApiContract = typeof CommentForApiContractSchema.infer

export const CommentForApiContractPartialFindResultSchema = type({
  'items?': type(type(CommentForApiContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'CommentForApiContractPartialFindResult' })

export type CommentForApiContractPartialFindResult =
  typeof CommentForApiContractPartialFindResultSchema.infer

export const CommentOptionalFieldsSchema = type("'None' | 'Entry'").configure({
  ref: 'CommentOptionalFields',
})

export type CommentOptionalFields = typeof CommentOptionalFieldsSchema.infer

export const CommentSortRuleSchema = type("'CreateDateDescending' | 'CreateDate'").configure({
  ref: 'CommentSortRule',
})

export type CommentSortRule = typeof CommentSortRuleSchema.infer

export const ContentLanguagePreferenceSchema = type(
  "'Default' | 'Japanese' | 'Romaji' | 'English'",
).configure({ ref: 'ContentLanguagePreference' })

export type ContentLanguagePreference = typeof ContentLanguagePreferenceSchema.infer

export const UserReportTypeSchema = type(
  "'MaliciousIP' | 'Spamming' | 'RemovePermissions' | 'Other'",
).configure({ ref: 'UserReportType' })

export type UserReportType = typeof UserReportTypeSchema.infer

export const CreateReportModelSchema = type({
  'reason?': 'string | null',
  'reportType?': UserReportTypeSchema,
  '+': 'reject',
}).configure({ ref: 'CreateReportModel' })

export type CreateReportModel = typeof CreateReportModelSchema.infer

export const DiscussionFolderContractSchema = type({
  'description?': 'string | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'lastTopicAuthor?': UserForApiContractSchema,
  'lastTopicDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'name?': 'string | null',
  'topicCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'DiscussionFolderContract' })

export type DiscussionFolderContract = typeof DiscussionFolderContractSchema.infer

export const DiscussionFolderOptionalFieldsSchema = type(
  "'None' | 'LastTopic' | 'TopicCount'",
).configure({ ref: 'DiscussionFolderOptionalFields' })

export type DiscussionFolderOptionalFields = typeof DiscussionFolderOptionalFieldsSchema.infer

export const DiscussionTopicContractSchema = type({
  'author?': UserForApiContractSchema,
  'commentCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'comments?': type(type(CommentForApiContractSchema).array()).or('null'),
  'content?': 'string | null',
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'folderId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'lastComment?': CommentForApiContractSchema,
  'locked?': 'boolean',
  'name?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'DiscussionTopicContract' })

export type DiscussionTopicContract = typeof DiscussionTopicContractSchema.infer

export const DiscussionTopicContractPartialFindResultSchema = type({
  'items?': type(type(DiscussionTopicContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'DiscussionTopicContractPartialFindResult' })

export type DiscussionTopicContractPartialFindResult =
  typeof DiscussionTopicContractPartialFindResultSchema.infer

export const DiscussionTopicOptionalFieldsSchema = type(
  "'None' | 'Comments' | 'CommentCount' | 'Content' | 'LastComment' | 'All'",
).configure({ ref: 'DiscussionTopicOptionalFields' })

export type DiscussionTopicOptionalFields = typeof DiscussionTopicOptionalFieldsSchema.infer

export const DiscussionTopicSortRuleSchema = type(
  "'None' | 'Name' | 'DateCreated' | 'LastCommentDate'",
).configure({ ref: 'DiscussionTopicSortRule' })

export type DiscussionTopicSortRule = typeof DiscussionTopicSortRuleSchema.infer

export const DistanceUnitSchema = type("'Kilometers' | 'Miles'").configure({ ref: 'DistanceUnit' })

export type DistanceUnit = typeof DistanceUnitSchema.infer

export const EnglishTranslatedStringContractSchema = type({
  'english?': 'string | null',
  'original?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'EnglishTranslatedStringContract' })

export type EnglishTranslatedStringContract = typeof EnglishTranslatedStringContractSchema.infer

export const EntryEditDataContractSchema = type({
  'time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'userId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'userName?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'EntryEditDataContract' })

export type EntryEditDataContract = typeof EntryEditDataContractSchema.infer

export const EntryForApiContractPartialFindResultSchema = type({
  'items?': type(type(EntryForApiContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'EntryForApiContractPartialFindResult' })

export type EntryForApiContractPartialFindResult =
  typeof EntryForApiContractPartialFindResultSchema.infer

export const EntryOptionalFieldsSchema = type(
  "'None' | 'AdditionalNames' | 'Description' | 'MainPicture' | 'Names' | 'PVs' | 'Tags' | 'WebLinks'",
).configure({ ref: 'EntryOptionalFields' })

export type EntryOptionalFields = typeof EntryOptionalFieldsSchema.infer

export const EntrySortRuleSchema = type(
  "'None' | 'Name' | 'AdditionDate' | 'ActivityDate'",
).configure({ ref: 'EntrySortRule' })

export type EntrySortRule = typeof EntrySortRuleSchema.infer

export const EntryTypesSchema = type(
  "'Nothing' | 'Album' | 'Artist' | 'DiscussionTopic' | 'PV' | 'ReleaseEvent' | 'ReleaseEventSeries' | 'Song' | 'SongList' | 'Tag' | 'User' | 'Venue'",
).configure({ ref: 'EntryTypes' })

export type EntryTypes = typeof EntryTypesSchema.infer

export const EventReportTypeSchema = type(
  "'InvalidInfo' | 'Duplicate' | 'Inappropriate' | 'Other'",
).configure({ ref: 'EventReportType' })

export type EventReportType = typeof EventReportTypeSchema.infer

export const EventSortRuleSchema = type(
  "'None' | 'Name' | 'Date' | 'AdditionDate' | 'SeriesName' | 'VenueName'",
).configure({ ref: 'EventSortRule' })

export type EventSortRule = typeof EventSortRuleSchema.infer

export const LocalizedStringWithIdContractSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'language?': ContentLanguageSelectionSchema,
  'value?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'LocalizedStringWithIdContract' })

export type LocalizedStringWithIdContract = typeof LocalizedStringWithIdContractSchema.infer

export const LogicalGroupingSchema = type("'And' | 'Or'").configure({ ref: 'LogicalGrouping' })

export type LogicalGrouping = typeof LogicalGroupingSchema.infer

export const NameMatchModeSchema = type(
  "'Auto' | 'Partial' | 'StartsWith' | 'Exact' | 'Words'",
).configure({ ref: 'NameMatchMode' })

export type NameMatchMode = typeof NameMatchModeSchema.infer

export const SongContractSchema = type({
  'additionalNames?': 'string | null',
  'artistString?': 'string | null',
  'createDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'deleted?': 'boolean',
  'favoritedTimes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'lengthSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'nicoId?': 'string | null',
  'publishDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'pvServices?': PVServicesSchema,
  'ratingScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'songType?': SongTypeSchema,
  'status?': EntryStatusSchema,
  'thumbUrl?': 'string | null',
  'version?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'SongContract' })

export type SongContract = typeof SongContractSchema.infer

export const PVForSongContractSchema = type({
  'author?': 'string | null',
  'createdBy?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'disabled?': 'boolean',
  'extendedMetadata?': PVExtendedMetadataSchema,
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'length?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'publishDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'pvId?': 'string | null',
  'pvType?': PVTypeSchema,
  'service?': PVServiceSchema,
  'song?': SongContractSchema,
  'thumbUrl?': 'string | null',
  'url?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'PVForSongContract' })

export type PVForSongContract = typeof PVForSongContractSchema.infer

export const PVForSongContractPartialFindResultSchema = type({
  'items?': type(type(PVForSongContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'PVForSongContractPartialFindResult' })

export type PVForSongContractPartialFindResult =
  typeof PVForSongContractPartialFindResultSchema.infer

export const PurchaseStatusesSchema = type(
  "'Nothing' | 'Wishlisted' | 'Ordered' | 'Owned' | 'All'",
).configure({ ref: 'PurchaseStatuses' })

export type PurchaseStatuses = typeof PurchaseStatusesSchema.infer

export const RatedSongForUserForApiContractSchema = type({
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'rating?': SongVoteRatingSchema,
  'song?': SongForApiContractSchema,
  'user?': UserForApiContractSchema,
  '+': 'reject',
}).configure({ ref: 'RatedSongForUserForApiContract' })

export type RatedSongForUserForApiContract = typeof RatedSongForUserForApiContractSchema.infer

export const RatedSongForUserForApiContractPartialFindResultSchema = type({
  'items?': type(type(RatedSongForUserForApiContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'RatedSongForUserForApiContractPartialFindResult' })

export type RatedSongForUserForApiContractPartialFindResult =
  typeof RatedSongForUserForApiContractPartialFindResultSchema.infer

export const RatedSongForUserSortRuleSchema = type(
  "'None' | 'Name' | 'AdditionDate' | 'PublishDate' | 'FavoritedTimes' | 'RatingScore' | 'RatingDate'",
).configure({ ref: 'RatedSongForUserSortRule' })

export type RatedSongForUserSortRule = typeof RatedSongForUserSortRuleSchema.infer

export const RelatedSongsContractSchema = type({
  'artistMatches?': type(type(SongForApiContractSchema).array()).or('null'),
  'likeMatches?': type(type(SongForApiContractSchema).array()).or('null'),
  'tagMatches?': type(type(SongForApiContractSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'RelatedSongsContract' })

export type RelatedSongsContract = typeof RelatedSongsContractSchema.infer

export const ReleaseEventForApiContractPartialFindResultSchema = type({
  'items?': type(type(ReleaseEventForApiContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'ReleaseEventForApiContractPartialFindResult' })

export type ReleaseEventForApiContractPartialFindResult =
  typeof ReleaseEventForApiContractPartialFindResultSchema.infer

export const ReleaseEventOptionalFieldsSchema = type(
  "'None' | 'AdditionalNames' | 'Artists' | 'Description' | 'MainPicture' | 'Names' | 'Series' | 'SongList' | 'Tags' | 'Venue' | 'WebLinks' | 'PVs'",
).configure({ ref: 'ReleaseEventOptionalFields' })

export type ReleaseEventOptionalFields = typeof ReleaseEventOptionalFieldsSchema.infer

export const ReleaseEventSeriesForApiContractSchema = type({
  'additionalNames?': 'string | null',
  'category?': EventCategorySchema,
  'description?': 'string | null',
  'events?': type(type(ReleaseEventForApiContractSchema).array()).or('null'),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'mainPicture?': EntryThumbForApiContractSchema,
  'name?': 'string | null',
  'names?': type(type(LocalizedStringContractSchema).array()).or('null'),
  'status?': EntryStatusSchema,
  'urlSlug?': 'string | null',
  'version?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'webLinks?': type(type(WebLinkForApiContractSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'ReleaseEventSeriesForApiContract' })

export type ReleaseEventSeriesForApiContract = typeof ReleaseEventSeriesForApiContractSchema.infer

export const ReleaseEventSeriesForApiContractPartialFindResultSchema = type({
  'items?': type(type(ReleaseEventSeriesForApiContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'ReleaseEventSeriesForApiContractPartialFindResult' })

export type ReleaseEventSeriesForApiContractPartialFindResult =
  typeof ReleaseEventSeriesForApiContractPartialFindResultSchema.infer

export const ReleaseEventSeriesForEditForApiContractSchema = type({
  'category?': EventCategorySchema,
  'defaultNameLanguage?': ContentLanguageSelectionSchema,
  'deleted?': 'boolean',
  'description?': 'string | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'mainPicture?': EntryThumbForApiContractSchema,
  'name?': 'string | null',
  'names?': type(type(LocalizedStringWithIdContractSchema).array()).or('null'),
  'status?': EntryStatusSchema,
  'webLinks?': type(type(WebLinkForApiContractSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'ReleaseEventSeriesForEditForApiContract' })

export type ReleaseEventSeriesForEditForApiContract =
  typeof ReleaseEventSeriesForEditForApiContractSchema.infer

export const ReleaseEventSeriesOptionalFieldsSchema = type(
  "'None' | 'AdditionalNames' | 'Description' | 'Events' | 'MainPicture' | 'Names' | 'WebLinks'",
).configure({ ref: 'ReleaseEventSeriesOptionalFields' })

export type ReleaseEventSeriesOptionalFields = typeof ReleaseEventSeriesOptionalFieldsSchema.infer

export const SongForApiContractPartialFindResultSchema = type({
  'items?': type(type(SongForApiContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'SongForApiContractPartialFindResult' })

export type SongForApiContractPartialFindResult =
  typeof SongForApiContractPartialFindResultSchema.infer

export const SongInListEditContractSchema = type({
  'notes?': 'string | null',
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'song?': SongForApiContractSchema,
  'songInListId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'SongInListEditContract' })

export type SongInListEditContract = typeof SongInListEditContractSchema.infer

export const SongInListForApiContractSchema = type({
  'notes?': 'string | null',
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'song?': SongForApiContractSchema,
  '+': 'reject',
}).configure({ ref: 'SongInListForApiContract' })

export type SongInListForApiContract = typeof SongInListForApiContractSchema.infer

export const SongInListForApiContractPartialFindResultSchema = type({
  'items?': type(type(SongInListForApiContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'SongInListForApiContractPartialFindResult' })

export type SongInListForApiContractPartialFindResult =
  typeof SongInListForApiContractPartialFindResultSchema.infer

export const SongListForApiContractSchema = type({
  'author?': UserForApiContractSchema,
  'deleted?': 'boolean',
  'description?': 'string | null',
  'eventDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'events?': type(type(ReleaseEventForApiContractSchema).array()).or('null'),
  'featuredCategory?': SongListFeaturedCategorySchema,
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'latestComments?': type(type(CommentForApiContractSchema).array()).or('null'),
  'mainPicture?': EntryThumbForApiContractSchema,
  'name?': 'string | null',
  'status?': EntryStatusSchema,
  'tags?': type(type(TagUsageForApiContractSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'SongListForApiContract' })

export type SongListForApiContract = typeof SongListForApiContractSchema.infer

export const SongListForApiContractPartialFindResultSchema = type({
  'items?': type(type(SongListForApiContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'SongListForApiContractPartialFindResult' })

export type SongListForApiContractPartialFindResult =
  typeof SongListForApiContractPartialFindResultSchema.infer

export const SongListForEditForApiContractSchema = type({
  'deleted?': 'boolean',
  'description?': 'string | null',
  'eventDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'featuredCategory?': SongListFeaturedCategorySchema,
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'mainPicture?': EntryThumbForApiContractSchema,
  'name?': 'string | null',
  'songLinks?': type(type(SongInListEditContractSchema).array()).or('null'),
  'status?': EntryStatusSchema,
  'updateNotes?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'SongListForEditForApiContract' })

export type SongListForEditForApiContract = typeof SongListForEditForApiContractSchema.infer

export const SongListOptionalFieldsSchema = type(
  "'None' | 'Description' | 'Events' | 'MainPicture' | 'Tags'",
).configure({ ref: 'SongListOptionalFields' })

export type SongListOptionalFields = typeof SongListOptionalFieldsSchema.infer

export const SongListSortRuleSchema = type("'None' | 'Name' | 'Date' | 'CreateDate'").configure({
  ref: 'SongListSortRule',
})

export type SongListSortRule = typeof SongListSortRuleSchema.infer

export const SongOptionalFieldsSchema = type(
  "'None' | 'AdditionalNames' | 'Albums' | 'Artists' | 'Lyrics' | 'MainPicture' | 'Names' | 'PVs' | 'ReleaseEvent' | 'Tags' | 'ThumbUrl' | 'WebLinks' | 'Bpm'",
).configure({ ref: 'SongOptionalFields' })

export type SongOptionalFields = typeof SongOptionalFieldsSchema.infer

export const SongRatingContractSchema = type({
  'rating?': SongVoteRatingSchema,
  '+': 'reject',
}).configure({ ref: 'SongRatingContract' })

export type SongRatingContract = typeof SongRatingContractSchema.infer

export const SongSortRuleSchema = type(
  "'None' | 'Name' | 'AdditionDate' | 'PublishDate' | 'FavoritedTimes' | 'RatingScore' | 'TagUsageCount' | 'SongType'",
).configure({ ref: 'SongSortRule' })

export type SongSortRule = typeof SongSortRuleSchema.infer

export const SongVocalistSelectionSchema = type(
  "'Nothing' | 'Vocaloid' | 'UTAU' | 'Other'",
).configure({ ref: 'SongVocalistSelection' })

export type SongVocalistSelection = typeof SongVocalistSelectionSchema.infer

export const SortDirectionSchema = type("'Ascending' | 'Descending'").configure({
  ref: 'SortDirection',
})

export type SortDirection = typeof SortDirectionSchema.infer

export const TagForApiContractSchema = type({
  'additionalNames?': 'string | null',
  'aliasedTo?': TagBaseContractSchema,
  'categoryName?': 'string | null',
  'createDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'defaultNameLanguage?': ContentLanguageSelectionSchema,
  'description?': 'string | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'mainPicture?': EntryThumbForApiContractSchema,
  'name?': 'string | null',
  'names?': type(type(LocalizedStringWithIdContractSchema).array()).or('null'),
  'parent?': TagBaseContractSchema,
  'relatedTags?': type(type(TagBaseContractSchema).array()).or('null'),
  'status?': EntryStatusSchema,
  'targets?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'translatedDescription?': EnglishTranslatedStringContractSchema,
  'urlSlug?': 'string | null',
  'usageCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'version?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'webLinks?': type(type(WebLinkForApiContractSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'TagForApiContract' })

export type TagForApiContract = typeof TagForApiContractSchema.infer

export const TagForApiContractPartialFindResultSchema = type({
  'items?': type(type(TagForApiContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'TagForApiContractPartialFindResult' })

export type TagForApiContractPartialFindResult =
  typeof TagForApiContractPartialFindResultSchema.infer

export const TagOptionalFieldsSchema = type(
  "'None' | 'AdditionalNames' | 'AliasedTo' | 'Description' | 'MainPicture' | 'Names' | 'Parent' | 'RelatedTags' | 'TranslatedDescription' | 'WebLinks'",
).configure({ ref: 'TagOptionalFields' })

export type TagOptionalFields = typeof TagOptionalFieldsSchema.infer

export const TagReportTypeSchema = type(
  "'InvalidInfo' | 'Duplicate' | 'Inappropriate' | 'Other'",
).configure({ ref: 'TagReportType' })

export type TagReportType = typeof TagReportTypeSchema.infer

export const TagSortRuleSchema = type(
  "'Nothing' | 'Name' | 'AdditionDate' | 'UsageCount'",
).configure({ ref: 'TagSortRule' })

export type TagSortRule = typeof TagSortRuleSchema.infer

export const TagTargetTypesSchema = type(
  "'Nothing' | 'Album' | 'Artist' | 'AlbumArtist' | 'Event' | 'Song' | 'AlbumSong' | 'ArtistSong' | 'SongList' | 'All'",
).configure({ ref: 'TagTargetTypes' })

export type TagTargetTypes = typeof TagTargetTypesSchema.infer

export const TopSongsDateFilterTypeSchema = type(
  "'CreateDate' | 'PublishDate' | 'Popularity'",
).configure({ ref: 'TopSongsDateFilterType' })

export type TopSongsDateFilterType = typeof TopSongsDateFilterTypeSchema.infer

export const UserEventRelationshipTypeSchema = type("'Interested' | 'Attending'").configure({
  ref: 'UserEventRelationshipType',
})

export type UserEventRelationshipType = typeof UserEventRelationshipTypeSchema.infer

export const UserForApiContractPartialFindResultSchema = type({
  'items?': type(type(UserForApiContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'UserForApiContractPartialFindResult' })

export type UserForApiContractPartialFindResult =
  typeof UserForApiContractPartialFindResultSchema.infer

export const UserInboxTypeSchema = type(
  "'Nothing' | 'Received' | 'Sent' | 'Notifications'",
).configure({ ref: 'UserInboxType' })

export type UserInboxType = typeof UserInboxTypeSchema.infer

export const UserMessageContractSchema = type({
  'body?': 'string | null',
  'createdFormatted?': 'string | null',
  'highPriority?': 'boolean',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'inbox?': UserInboxTypeSchema,
  'read?': 'boolean',
  'receiver?': UserForApiContractSchema,
  'sender?': UserForApiContractSchema,
  'subject?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'UserMessageContract' })

export type UserMessageContract = typeof UserMessageContractSchema.infer

export const UserMessageContractPartialFindResultSchema = type({
  'items?': type(type(UserMessageContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'UserMessageContractPartialFindResult' })

export type UserMessageContractPartialFindResult =
  typeof UserMessageContractPartialFindResultSchema.infer

export const UserOptionalFieldsSchema = type(
  "'None' | 'KnownLanguages' | 'MainPicture' | 'OldUsernames'",
).configure({ ref: 'UserOptionalFields' })

export type UserOptionalFields = typeof UserOptionalFieldsSchema.infer

export const UserSortRuleSchema = type("'RegisterDate' | 'Name' | 'Group'").configure({
  ref: 'UserSortRule',
})

export type UserSortRule = typeof UserSortRuleSchema.infer

export const VenueForApiContractPartialFindResultSchema = type({
  'items?': type(type(VenueForApiContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'VenueForApiContractPartialFindResult' })

export type VenueForApiContractPartialFindResult =
  typeof VenueForApiContractPartialFindResultSchema.infer

export const VenueOptionalFieldsSchema = type(
  "'None' | 'AdditionalNames' | 'Description' | 'Events' | 'Names' | 'WebLinks'",
).configure({ ref: 'VenueOptionalFields' })

export type VenueOptionalFields = typeof VenueOptionalFieldsSchema.infer

export const VenueReportTypeSchema = type(
  "'InvalidInfo' | 'Duplicate' | 'Inappropriate' | 'Other'",
).configure({ ref: 'VenueReportType' })

export type VenueReportType = typeof VenueReportTypeSchema.infer

export const VenueSortRuleSchema = type("'None' | 'Name' | 'Distance'").configure({
  ref: 'VenueSortRule',
})

export type VenueSortRule = typeof VenueSortRuleSchema.infer
