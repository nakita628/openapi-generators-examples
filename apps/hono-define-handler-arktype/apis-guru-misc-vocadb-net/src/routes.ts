import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const UserGroupIdSchema = type(
  "'Nothing' | 'Limited' | 'Regular' | 'Trusted' | 'Moderator' | 'Admin'",
)

export type UserGroupId = typeof UserGroupIdSchema.infer

export const UserLanguageProficiencySchema = type(
  "'Nothing' | 'Basics' | 'Intermediate' | 'Advanced' | 'Native'",
)

export type UserLanguageProficiency = typeof UserLanguageProficiencySchema.infer

export const UserKnownLanguageContractSchema = type({
  'cultureCode?': 'string | null',
  'proficiency?': UserLanguageProficiencySchema,
  '+': 'reject',
})

export type UserKnownLanguageContract = typeof UserKnownLanguageContractSchema.infer

export const EntryThumbForApiContractSchema = type({
  'mime?': 'string | null',
  'name?': 'string | null',
  'urlOriginal?': 'string | null',
  'urlSmallThumb?': 'string | null',
  'urlThumb?': 'string | null',
  'urlTinyThumb?': 'string | null',
  '+': 'reject',
})

export type EntryThumbForApiContract = typeof EntryThumbForApiContractSchema.infer

export const OldUsernameContractSchema = type({
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'oldName?': 'string | null',
  '+': 'reject',
})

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
})

export type UserForApiContract = typeof UserForApiContractSchema.infer

export const EntryStatusSchema = type("'Draft' | 'Finished' | 'Approved' | 'Locked'")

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
})

export type ArchivedObjectVersionForApiContract =
  typeof ArchivedObjectVersionForApiContractSchema.infer

export const EntryEditEventSchema = type("'Created' | 'Updated' | 'Deleted' | 'Restored'")

export type EntryEditEvent = typeof EntryEditEventSchema.infer

export const ArtistTypeSchema = type.enumerated(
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

export type ArtistType = typeof ArtistTypeSchema.infer

export const ContentLanguageSelectionSchema = type(
  "'Unspecified' | 'Japanese' | 'Romaji' | 'English'",
)

export type ContentLanguageSelection = typeof ContentLanguageSelectionSchema.infer

export const DiscTypeSchema = type(
  "'Unknown' | 'Album' | 'Single' | 'EP' | 'SplitAlbum' | 'Compilation' | 'Video' | 'Artbook' | 'Game' | 'Fanmade' | 'Instrumental' | 'Other'",
)

export type DiscType = typeof DiscTypeSchema.infer

export const EntryTypeSchema = type(
  "'Undefined' | 'Album' | 'Artist' | 'DiscussionTopic' | 'PV' | 'ReleaseEvent' | 'ReleaseEventSeries' | 'Song' | 'SongList' | 'Tag' | 'User' | 'Venue'",
)

export type EntryType = typeof EntryTypeSchema.infer

export const EventCategorySchema = type(
  "'Unspecified' | 'AlbumRelease' | 'Anniversary' | 'Club' | 'Concert' | 'Contest' | 'Convention' | 'Other' | 'Festival'",
)

export type EventCategory = typeof EventCategorySchema.infer

export const LocalizedStringContractSchema = type({
  'language?': ContentLanguageSelectionSchema,
  'value?': 'string | null',
  '+': 'reject',
})

export type LocalizedStringContract = typeof LocalizedStringContractSchema.infer

export const PVExtendedMetadataSchema = type({ 'json?': 'string | null', '+': 'reject' })

export type PVExtendedMetadata = typeof PVExtendedMetadataSchema.infer

export const PVTypeSchema = type("'Original' | 'Reprint' | 'Other'")

export type PVType = typeof PVTypeSchema.infer

export const PVServiceSchema = type(
  "'NicoNicoDouga' | 'Youtube' | 'SoundCloud' | 'Vimeo' | 'Piapro' | 'Bilibili' | 'File' | 'LocalFile' | 'Creofuga' | 'Bandcamp'",
)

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
})

export type PVContract = typeof PVContractSchema.infer

export const SongListFeaturedCategorySchema = type(
  "'Nothing' | 'Concerts' | 'VocaloidRanking' | 'Pools' | 'Other'",
)

export type SongListFeaturedCategory = typeof SongListFeaturedCategorySchema.infer

export const SongTypeSchema = type(
  "'Unspecified' | 'Original' | 'Remaster' | 'Remix' | 'Cover' | 'Arrangement' | 'Instrumental' | 'Mashup' | 'MusicPV' | 'DramaPV' | 'Live' | 'Illustration' | 'Other'",
)

export type SongType = typeof SongTypeSchema.infer

export const TagBaseContractSchema = type({
  'additionalNames?': 'string | null',
  'categoryName?': 'string | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'urlSlug?': 'string | null',
  '+': 'reject',
})

export type TagBaseContract = typeof TagBaseContractSchema.infer

export const TagUsageForApiContractSchema = type({
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'tag?': TagBaseContractSchema,
  '+': 'reject',
})

export type TagUsageForApiContract = typeof TagUsageForApiContractSchema.infer

export const WebLinkCategorySchema = type("'Official' | 'Commercial' | 'Reference' | 'Other'")

export type WebLinkCategory = typeof WebLinkCategorySchema.infer

export const ArchivedWebLinkContractSchema = type({
  'category?': WebLinkCategorySchema,
  'description?': 'string | null',
  'disabled?': 'boolean',
  'url?': 'string | null',
  '+': 'reject',
})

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
})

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
})

export type ActivityEntryForApiContract = typeof ActivityEntryForApiContractSchema.infer

export const ActivityEntryForApiContractPartialFindResultSchema = type({
  'items?': type(type(ActivityEntryForApiContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ActivityEntryForApiContractPartialFindResult =
  typeof ActivityEntryForApiContractPartialFindResultSchema.infer

export const ActivityEntryOptionalFieldsSchema = type("'None' | 'ArchivedVersion' | 'Entry'")

export type ActivityEntryOptionalFields = typeof ActivityEntryOptionalFieldsSchema.infer

export const ActivityEntrySortRuleSchema = type("'CreateDateDescending' | 'CreateDate'")

export type ActivityEntrySortRule = typeof ActivityEntrySortRuleSchema.infer

export const AdvancedFilterTypeSchema = type(
  "'Nothing' | 'ArtistType' | 'WebLink' | 'HasUserAccount' | 'RootVoicebank' | 'VoiceProvider' | 'HasStoreLink' | 'HasTracks' | 'NoCoverPicture' | 'HasAlbum' | 'HasOriginalMedia' | 'HasMedia' | 'HasMultipleVoicebanks' | 'HasPublishDate' | 'Lyrics' | 'LyricsContent'",
)

export type AdvancedFilterType = typeof AdvancedFilterTypeSchema.infer

export const AdvancedSearchFilterParamsSchema = type({
  'filterType?': AdvancedFilterTypeSchema,
  'negate?': 'boolean',
  'param?': 'string | null',
  '+': 'reject',
})

export type AdvancedSearchFilterParams = typeof AdvancedSearchFilterParamsSchema.infer

export const OptionalDateTimeContractSchema = type({
  'day?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'formatted?': 'string | null',
  'isEmpty?': 'boolean',
  'month?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'year?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
})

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
})

export type ArtistContract = typeof ArtistContractSchema.infer

export const ArtistEventRolesSchema = type(
  "'Default' | 'Dancer' | 'DJ' | 'Instrumentalist' | 'Organizer' | 'Promoter' | 'VJ' | 'Vocalist' | 'VoiceManipulator' | 'OtherPerformer' | 'Other'",
)

export type ArtistEventRoles = typeof ArtistEventRolesSchema.infer

export const ArtistForEventContractSchema = type({
  'artist?': ArtistContractSchema,
  'effectiveRoles?': ArtistEventRolesSchema,
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'roles?': ArtistEventRolesSchema,
  '+': 'reject',
})

export type ArtistForEventContract = typeof ArtistForEventContractSchema.infer

export const WebLinkContractSchema = type({
  'category?': WebLinkCategorySchema,
  'description?': 'string | null',
  'descriptionOrUrl?': 'string | null',
  'disabled?': 'boolean',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'url?': 'string | null',
  '+': 'reject',
})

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
})

export type ReleaseEventSeriesContract = typeof ReleaseEventSeriesContractSchema.infer

export const SongListBaseContractSchema = type({
  'featuredCategory?': SongListFeaturedCategorySchema,
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  '+': 'reject',
})

export type SongListBaseContract = typeof SongListBaseContractSchema.infer

export const OptionalGeoPointContractSchema = type({
  'formatted?': 'string | null',
  'hasValue?': 'boolean',
  'latitude?': 'number | null',
  'longitude?': 'number | null',
  '+': 'reject',
})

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
})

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
})

export type ReleaseEventContract = typeof ReleaseEventContractSchema.infer

export const WebLinkForApiContractSchema = type({
  'category?': WebLinkCategorySchema,
  'description?': 'string | null',
  'descriptionOrUrl?': 'string | null',
  'disabled?': 'boolean',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'url?': 'string | null',
  '+': 'reject',
})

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
})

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
})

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
})

export type AlbumContract = typeof AlbumContractSchema.infer

export const DiscMediaTypeSchema = type("'Audio' | 'Video'")

export type DiscMediaType = typeof DiscMediaTypeSchema.infer

export const AlbumDiscPropertiesContractSchema = type({
  'discNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'mediaType?': DiscMediaTypeSchema,
  'name?': 'string | null',
  '+': 'reject',
})

export type AlbumDiscPropertiesContract = typeof AlbumDiscPropertiesContractSchema.infer

export const ArtistCategoriesSchema = type(
  "'Nothing' | 'Vocalist' | 'Producer' | 'Animator' | 'Label' | 'Circle' | 'Other' | 'Band' | 'Illustrator' | 'Subject'",
)

export type ArtistCategories = typeof ArtistCategoriesSchema.infer

export const ArtistRolesSchema = type.enumerated(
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

export type ArtistRoles = typeof ArtistRolesSchema.infer

export const ArtistForAlbumForApiContractSchema = type({
  'artist?': ArtistContractSchema,
  'categories?': ArtistCategoriesSchema,
  'effectiveRoles?': ArtistRolesSchema,
  'isSupport?': 'boolean',
  'name?': 'string | null',
  'roles?': ArtistRolesSchema,
  '+': 'reject',
})

export type ArtistForAlbumForApiContract = typeof ArtistForAlbumForApiContractSchema.infer

export const AlbumIdentifierContractSchema = type({ 'value?': 'string | null', '+': 'reject' })

export type AlbumIdentifierContract = typeof AlbumIdentifierContractSchema.infer

export const SongVoteRatingSchema = type("'Nothing' | 'Dislike' | 'Like' | 'Favorite'")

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
})

export type ArtistForSongContract = typeof ArtistForSongContractSchema.infer

export const TranslationTypeSchema = type("'Original' | 'Romanized' | 'Translation'")

export type TranslationType = typeof TranslationTypeSchema.infer

export const LyricsForSongContractSchema = type({
  'cultureCode?': 'string | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'source?': 'string | null',
  'translationType?': TranslationTypeSchema,
  'url?': 'string | null',
  'value?': 'string | null',
  '+': 'reject',
})

export type LyricsForSongContract = typeof LyricsForSongContractSchema.infer

export const PVServicesSchema = type(
  "'Nothing' | 'NicoNicoDouga' | 'Youtube' | 'SoundCloud' | 'Vimeo' | 'Piapro' | 'Bilibili' | 'File' | 'LocalFile' | 'Creofuga' | 'Bandcamp'",
)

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
})

export type SongForApiContract = typeof SongForApiContractSchema.infer

export const SongInAlbumForApiContractSchema = type({
  'discNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'rating?': SongVoteRatingSchema,
  'song?': SongForApiContractSchema,
  'trackNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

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
})

export type AlbumForApiContract = typeof AlbumForApiContractSchema.infer

export const AlbumForApiContractPartialFindResultSchema = type({
  'items?': type(type(AlbumForApiContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type AlbumForApiContractPartialFindResult =
  typeof AlbumForApiContractPartialFindResultSchema.infer

export const MediaTypeSchema = type("'PhysicalDisc' | 'DigitalDownload' | 'Other'")

export type MediaType = typeof MediaTypeSchema.infer

export const PurchaseStatusSchema = type("'Nothing' | 'Wishlisted' | 'Ordered' | 'Owned'")

export type PurchaseStatus = typeof PurchaseStatusSchema.infer

export const AlbumForUserForApiContractSchema = type({
  'album?': AlbumForApiContractSchema,
  'mediaType?': MediaTypeSchema,
  'purchaseStatus?': PurchaseStatusSchema,
  'rating?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'user?': UserForApiContractSchema,
  '+': 'reject',
})

export type AlbumForUserForApiContract = typeof AlbumForUserForApiContractSchema.infer

export const AlbumForUserForApiContractPartialFindResultSchema = type({
  'items?': type(type(AlbumForUserForApiContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type AlbumForUserForApiContractPartialFindResult =
  typeof AlbumForUserForApiContractPartialFindResultSchema.infer

export const AlbumOptionalFieldsSchema = type(
  "'None' | 'AdditionalNames' | 'Artists' | 'Description' | 'Discs' | 'Identifiers' | 'MainPicture' | 'Names' | 'PVs' | 'ReleaseEvent' | 'Tags' | 'Tracks' | 'WebLinks'",
)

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
})

export type AlbumReviewContract = typeof AlbumReviewContractSchema.infer

export const AlbumSortRuleSchema = type(
  "'None' | 'Name' | 'ReleaseDate' | 'ReleaseDateWithNulls' | 'AdditionDate' | 'RatingAverage' | 'RatingTotal' | 'NameThenReleaseDate' | 'CollectionCount'",
)

export type AlbumSortRule = typeof AlbumSortRuleSchema.infer

export const ArtistAlbumParticipationStatusSchema = type(
  "'Everything' | 'OnlyMainAlbums' | 'OnlyCollaborations'",
)

export type ArtistAlbumParticipationStatus = typeof ArtistAlbumParticipationStatusSchema.infer

export const ArtistLinkTypeSchema = type(
  "'CharacterDesigner' | 'Group' | 'Illustrator' | 'Manager' | 'VoiceProvider'",
)

export type ArtistLinkType = typeof ArtistLinkTypeSchema.infer

export const ArtistForArtistForApiContractSchema = type({
  'artist?': ArtistContractSchema,
  'linkType?': ArtistLinkTypeSchema,
  '+': 'reject',
})

export type ArtistForArtistForApiContract = typeof ArtistForArtistForApiContractSchema.infer

export const ArtistRelationsForApiSchema = type({
  'latestAlbums?': type(type(AlbumForApiContractSchema).array()).or('null'),
  'latestEvents?': type(type(ReleaseEventForApiContractSchema).array()).or('null'),
  'latestSongs?': type(type(SongForApiContractSchema).array()).or('null'),
  'popularAlbums?': type(type(AlbumForApiContractSchema).array()).or('null'),
  'popularSongs?': type(type(SongForApiContractSchema).array()).or('null'),
  '+': 'reject',
})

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
})

export type ArtistForApiContract = typeof ArtistForApiContractSchema.infer

export const ArtistForApiContractPartialFindResultSchema = type({
  'items?': type(type(ArtistForApiContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ArtistForApiContractPartialFindResult =
  typeof ArtistForApiContractPartialFindResultSchema.infer

export const ArtistForUserForApiContractSchema = type({
  'artist?': ArtistForApiContractSchema,
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ArtistForUserForApiContract = typeof ArtistForUserForApiContractSchema.infer

export const ArtistForUserForApiContractPartialFindResultSchema = type({
  'items?': type(type(ArtistForUserForApiContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ArtistForUserForApiContractPartialFindResult =
  typeof ArtistForUserForApiContractPartialFindResultSchema.infer

export const ArtistOptionalFieldsSchema = type(
  "'None' | 'AdditionalNames' | 'ArtistLinks' | 'ArtistLinksReverse' | 'BaseVoicebank' | 'Description' | 'MainPicture' | 'Names' | 'Tags' | 'WebLinks'",
)

export type ArtistOptionalFields = typeof ArtistOptionalFieldsSchema.infer

export const ArtistRelationsFieldsSchema = type(
  "'None' | 'LatestAlbums' | 'LatestEvents' | 'LatestSongs' | 'PopularAlbums' | 'PopularSongs' | 'All'",
)

export type ArtistRelationsFields = typeof ArtistRelationsFieldsSchema.infer

export const ArtistSortRuleSchema = type(
  "'None' | 'Name' | 'AdditionDate' | 'AdditionDateAsc' | 'ReleaseDate' | 'SongCount' | 'SongRating' | 'FollowerCount' | 'ArtistType'",
)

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
})

export type CommentForApiContract = typeof CommentForApiContractSchema.infer

export const CommentForApiContractPartialFindResultSchema = type({
  'items?': type(type(CommentForApiContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type CommentForApiContractPartialFindResult =
  typeof CommentForApiContractPartialFindResultSchema.infer

export const CommentOptionalFieldsSchema = type("'None' | 'Entry'")

export type CommentOptionalFields = typeof CommentOptionalFieldsSchema.infer

export const CommentSortRuleSchema = type("'CreateDateDescending' | 'CreateDate'")

export type CommentSortRule = typeof CommentSortRuleSchema.infer

export const ContentLanguagePreferenceSchema = type("'Default' | 'Japanese' | 'Romaji' | 'English'")

export type ContentLanguagePreference = typeof ContentLanguagePreferenceSchema.infer

export const UserReportTypeSchema = type(
  "'MaliciousIP' | 'Spamming' | 'RemovePermissions' | 'Other'",
)

export type UserReportType = typeof UserReportTypeSchema.infer

export const CreateReportModelSchema = type({
  'reason?': 'string | null',
  'reportType?': UserReportTypeSchema,
  '+': 'reject',
})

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
})

export type DiscussionFolderContract = typeof DiscussionFolderContractSchema.infer

export const DiscussionFolderOptionalFieldsSchema = type("'None' | 'LastTopic' | 'TopicCount'")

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
})

export type DiscussionTopicContract = typeof DiscussionTopicContractSchema.infer

export const DiscussionTopicContractPartialFindResultSchema = type({
  'items?': type(type(DiscussionTopicContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type DiscussionTopicContractPartialFindResult =
  typeof DiscussionTopicContractPartialFindResultSchema.infer

export const DiscussionTopicOptionalFieldsSchema = type(
  "'None' | 'Comments' | 'CommentCount' | 'Content' | 'LastComment' | 'All'",
)

export type DiscussionTopicOptionalFields = typeof DiscussionTopicOptionalFieldsSchema.infer

export const DiscussionTopicSortRuleSchema = type(
  "'None' | 'Name' | 'DateCreated' | 'LastCommentDate'",
)

export type DiscussionTopicSortRule = typeof DiscussionTopicSortRuleSchema.infer

export const DistanceUnitSchema = type("'Kilometers' | 'Miles'")

export type DistanceUnit = typeof DistanceUnitSchema.infer

export const EnglishTranslatedStringContractSchema = type({
  'english?': 'string | null',
  'original?': 'string | null',
  '+': 'reject',
})

export type EnglishTranslatedStringContract = typeof EnglishTranslatedStringContractSchema.infer

export const EntryEditDataContractSchema = type({
  'time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'userId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'userName?': 'string | null',
  '+': 'reject',
})

export type EntryEditDataContract = typeof EntryEditDataContractSchema.infer

export const EntryForApiContractPartialFindResultSchema = type({
  'items?': type(type(EntryForApiContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type EntryForApiContractPartialFindResult =
  typeof EntryForApiContractPartialFindResultSchema.infer

export const EntryOptionalFieldsSchema = type(
  "'None' | 'AdditionalNames' | 'Description' | 'MainPicture' | 'Names' | 'PVs' | 'Tags' | 'WebLinks'",
)

export type EntryOptionalFields = typeof EntryOptionalFieldsSchema.infer

export const EntrySortRuleSchema = type("'None' | 'Name' | 'AdditionDate' | 'ActivityDate'")

export type EntrySortRule = typeof EntrySortRuleSchema.infer

export const EntryTypesSchema = type(
  "'Nothing' | 'Album' | 'Artist' | 'DiscussionTopic' | 'PV' | 'ReleaseEvent' | 'ReleaseEventSeries' | 'Song' | 'SongList' | 'Tag' | 'User' | 'Venue'",
)

export type EntryTypes = typeof EntryTypesSchema.infer

export const EventReportTypeSchema = type("'InvalidInfo' | 'Duplicate' | 'Inappropriate' | 'Other'")

export type EventReportType = typeof EventReportTypeSchema.infer

export const EventSortRuleSchema = type(
  "'None' | 'Name' | 'Date' | 'AdditionDate' | 'SeriesName' | 'VenueName'",
)

export type EventSortRule = typeof EventSortRuleSchema.infer

export const LocalizedStringWithIdContractSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'language?': ContentLanguageSelectionSchema,
  'value?': 'string | null',
  '+': 'reject',
})

export type LocalizedStringWithIdContract = typeof LocalizedStringWithIdContractSchema.infer

export const LogicalGroupingSchema = type("'And' | 'Or'")

export type LogicalGrouping = typeof LogicalGroupingSchema.infer

export const NameMatchModeSchema = type("'Auto' | 'Partial' | 'StartsWith' | 'Exact' | 'Words'")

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
})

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
})

export type PVForSongContract = typeof PVForSongContractSchema.infer

export const PVForSongContractPartialFindResultSchema = type({
  'items?': type(type(PVForSongContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type PVForSongContractPartialFindResult =
  typeof PVForSongContractPartialFindResultSchema.infer

export const PurchaseStatusesSchema = type("'Nothing' | 'Wishlisted' | 'Ordered' | 'Owned' | 'All'")

export type PurchaseStatuses = typeof PurchaseStatusesSchema.infer

export const RatedSongForUserForApiContractSchema = type({
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'rating?': SongVoteRatingSchema,
  'song?': SongForApiContractSchema,
  'user?': UserForApiContractSchema,
  '+': 'reject',
})

export type RatedSongForUserForApiContract = typeof RatedSongForUserForApiContractSchema.infer

export const RatedSongForUserForApiContractPartialFindResultSchema = type({
  'items?': type(type(RatedSongForUserForApiContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type RatedSongForUserForApiContractPartialFindResult =
  typeof RatedSongForUserForApiContractPartialFindResultSchema.infer

export const RatedSongForUserSortRuleSchema = type(
  "'None' | 'Name' | 'AdditionDate' | 'PublishDate' | 'FavoritedTimes' | 'RatingScore' | 'RatingDate'",
)

export type RatedSongForUserSortRule = typeof RatedSongForUserSortRuleSchema.infer

export const RelatedSongsContractSchema = type({
  'artistMatches?': type(type(SongForApiContractSchema).array()).or('null'),
  'likeMatches?': type(type(SongForApiContractSchema).array()).or('null'),
  'tagMatches?': type(type(SongForApiContractSchema).array()).or('null'),
  '+': 'reject',
})

export type RelatedSongsContract = typeof RelatedSongsContractSchema.infer

export const ReleaseEventForApiContractPartialFindResultSchema = type({
  'items?': type(type(ReleaseEventForApiContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ReleaseEventForApiContractPartialFindResult =
  typeof ReleaseEventForApiContractPartialFindResultSchema.infer

export const ReleaseEventOptionalFieldsSchema = type(
  "'None' | 'AdditionalNames' | 'Artists' | 'Description' | 'MainPicture' | 'Names' | 'Series' | 'SongList' | 'Tags' | 'Venue' | 'WebLinks' | 'PVs'",
)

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
})

export type ReleaseEventSeriesForApiContract = typeof ReleaseEventSeriesForApiContractSchema.infer

export const ReleaseEventSeriesForApiContractPartialFindResultSchema = type({
  'items?': type(type(ReleaseEventSeriesForApiContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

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
})

export type ReleaseEventSeriesForEditForApiContract =
  typeof ReleaseEventSeriesForEditForApiContractSchema.infer

export const ReleaseEventSeriesOptionalFieldsSchema = type(
  "'None' | 'AdditionalNames' | 'Description' | 'Events' | 'MainPicture' | 'Names' | 'WebLinks'",
)

export type ReleaseEventSeriesOptionalFields = typeof ReleaseEventSeriesOptionalFieldsSchema.infer

export const SongForApiContractPartialFindResultSchema = type({
  'items?': type(type(SongForApiContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type SongForApiContractPartialFindResult =
  typeof SongForApiContractPartialFindResultSchema.infer

export const SongInListEditContractSchema = type({
  'notes?': 'string | null',
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'song?': SongForApiContractSchema,
  'songInListId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type SongInListEditContract = typeof SongInListEditContractSchema.infer

export const SongInListForApiContractSchema = type({
  'notes?': 'string | null',
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'song?': SongForApiContractSchema,
  '+': 'reject',
})

export type SongInListForApiContract = typeof SongInListForApiContractSchema.infer

export const SongInListForApiContractPartialFindResultSchema = type({
  'items?': type(type(SongInListForApiContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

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
})

export type SongListForApiContract = typeof SongListForApiContractSchema.infer

export const SongListForApiContractPartialFindResultSchema = type({
  'items?': type(type(SongListForApiContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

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
})

export type SongListForEditForApiContract = typeof SongListForEditForApiContractSchema.infer

export const SongListOptionalFieldsSchema = type(
  "'None' | 'Description' | 'Events' | 'MainPicture' | 'Tags'",
)

export type SongListOptionalFields = typeof SongListOptionalFieldsSchema.infer

export const SongListSortRuleSchema = type("'None' | 'Name' | 'Date' | 'CreateDate'")

export type SongListSortRule = typeof SongListSortRuleSchema.infer

export const SongOptionalFieldsSchema = type(
  "'None' | 'AdditionalNames' | 'Albums' | 'Artists' | 'Lyrics' | 'MainPicture' | 'Names' | 'PVs' | 'ReleaseEvent' | 'Tags' | 'ThumbUrl' | 'WebLinks' | 'Bpm'",
)

export type SongOptionalFields = typeof SongOptionalFieldsSchema.infer

export const SongRatingContractSchema = type({ 'rating?': SongVoteRatingSchema, '+': 'reject' })

export type SongRatingContract = typeof SongRatingContractSchema.infer

export const SongSortRuleSchema = type(
  "'None' | 'Name' | 'AdditionDate' | 'PublishDate' | 'FavoritedTimes' | 'RatingScore' | 'TagUsageCount' | 'SongType'",
)

export type SongSortRule = typeof SongSortRuleSchema.infer

export const SongVocalistSelectionSchema = type("'Nothing' | 'Vocaloid' | 'UTAU' | 'Other'")

export type SongVocalistSelection = typeof SongVocalistSelectionSchema.infer

export const SortDirectionSchema = type("'Ascending' | 'Descending'")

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
})

export type TagForApiContract = typeof TagForApiContractSchema.infer

export const TagForApiContractPartialFindResultSchema = type({
  'items?': type(type(TagForApiContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type TagForApiContractPartialFindResult =
  typeof TagForApiContractPartialFindResultSchema.infer

export const TagOptionalFieldsSchema = type(
  "'None' | 'AdditionalNames' | 'AliasedTo' | 'Description' | 'MainPicture' | 'Names' | 'Parent' | 'RelatedTags' | 'TranslatedDescription' | 'WebLinks'",
)

export type TagOptionalFields = typeof TagOptionalFieldsSchema.infer

export const TagReportTypeSchema = type("'InvalidInfo' | 'Duplicate' | 'Inappropriate' | 'Other'")

export type TagReportType = typeof TagReportTypeSchema.infer

export const TagSortRuleSchema = type("'Nothing' | 'Name' | 'AdditionDate' | 'UsageCount'")

export type TagSortRule = typeof TagSortRuleSchema.infer

export const TagTargetTypesSchema = type(
  "'Nothing' | 'Album' | 'Artist' | 'AlbumArtist' | 'Event' | 'Song' | 'AlbumSong' | 'ArtistSong' | 'SongList' | 'All'",
)

export type TagTargetTypes = typeof TagTargetTypesSchema.infer

export const TopSongsDateFilterTypeSchema = type("'CreateDate' | 'PublishDate' | 'Popularity'")

export type TopSongsDateFilterType = typeof TopSongsDateFilterTypeSchema.infer

export const UserEventRelationshipTypeSchema = type("'Interested' | 'Attending'")

export type UserEventRelationshipType = typeof UserEventRelationshipTypeSchema.infer

export const UserForApiContractPartialFindResultSchema = type({
  'items?': type(type(UserForApiContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type UserForApiContractPartialFindResult =
  typeof UserForApiContractPartialFindResultSchema.infer

export const UserInboxTypeSchema = type("'Nothing' | 'Received' | 'Sent' | 'Notifications'")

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
})

export type UserMessageContract = typeof UserMessageContractSchema.infer

export const UserMessageContractPartialFindResultSchema = type({
  'items?': type(type(UserMessageContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type UserMessageContractPartialFindResult =
  typeof UserMessageContractPartialFindResultSchema.infer

export const UserOptionalFieldsSchema = type(
  "'None' | 'KnownLanguages' | 'MainPicture' | 'OldUsernames'",
)

export type UserOptionalFields = typeof UserOptionalFieldsSchema.infer

export const UserSortRuleSchema = type("'RegisterDate' | 'Name' | 'Group'")

export type UserSortRule = typeof UserSortRuleSchema.infer

export const VenueForApiContractPartialFindResultSchema = type({
  'items?': type(type(VenueForApiContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type VenueForApiContractPartialFindResult =
  typeof VenueForApiContractPartialFindResultSchema.infer

export const VenueOptionalFieldsSchema = type(
  "'None' | 'AdditionalNames' | 'Description' | 'Events' | 'Names' | 'WebLinks'",
)

export type VenueOptionalFields = typeof VenueOptionalFieldsSchema.infer

export const VenueReportTypeSchema = type("'InvalidInfo' | 'Duplicate' | 'Inappropriate' | 'Other'")

export type VenueReportType = typeof VenueReportTypeSchema.infer

export const VenueSortRuleSchema = type("'None' | 'Name' | 'Distance'")

export type VenueSortRule = typeof VenueSortRuleSchema.infer

export const getApiActivityEntriesHandler = defineHandler({
  query: {
    '~standard': type({
      'before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'userId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'editEvent?': EntryEditEventSchema,
      'entryType?': EntryTypeSchema,
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': ActivityEntryOptionalFieldsSchema,
      'entryFields?': EntryOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
      'sortRule?': ActivityEntrySortRuleSchema,
    })['~standard'],
  },
  response: { '~standard': ActivityEntryForApiContractPartialFindResultSchema['~standard'] },
})

export const getApiAlbumsHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'discTypes?': DiscTypeSchema,
      'tagName[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'tagId[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'childTags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'artistId[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'artistParticipationStatus?': ArtistAlbumParticipationStatusSchema,
      'childVoicebanks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeMembers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'barcode?': 'string',
      'status?': EntryStatusSchema,
      'releaseDateAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'releaseDateBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'advancedFilters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'filterType?': AdvancedFilterTypeSchema,
            'negate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            'param?': 'string | null',
            '+': 'reject',
          }),
        ).array(),
      ),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': AlbumSortRuleSchema,
      'preferAccurateMatches?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'nameMatchMode?': NameMatchModeSchema,
      'fields?': AlbumOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
    })['~standard'],
  },
  response: { '~standard': AlbumForApiContractPartialFindResultSchema['~standard'] },
})

export const postApiAlbumsCommentsCommentIdHandler = defineHandler({
  param: {
    '~standard': type({
      commentId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': CommentForApiContractSchema['~standard'] },
})

export const deleteApiAlbumsCommentsCommentIdHandler = defineHandler({
  param: {
    '~standard': type({
      commentId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiAlbumsNamesHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'nameMatchMode?': NameMatchModeSchema,
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string[]')['~standard'] },
})

export const getApiAlbumsNewHandler = defineHandler({
  query: {
    '~standard': type({
      'languagePreference?': ContentLanguagePreferenceSchema,
      'fields?': AlbumOptionalFieldsSchema,
    })['~standard'],
  },
  response: { '~standard': type(AlbumForApiContractSchema).array()['~standard'] },
})

export const getApiAlbumsTopHandler = defineHandler({
  query: {
    '~standard': type({
      'ignoreIds[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'languagePreference?': ContentLanguagePreferenceSchema,
      'fields?': AlbumOptionalFieldsSchema,
    })['~standard'],
  },
  response: { '~standard': type(AlbumForApiContractSchema).array()['~standard'] },
})

export const getApiAlbumsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'fields?': AlbumOptionalFieldsSchema,
      'songFields?': SongOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
    })['~standard'],
  },
  response: { '~standard': AlbumForApiContractSchema['~standard'] },
})

export const deleteApiAlbumsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: { '~standard': type({ 'notes?': 'string' })['~standard'] },
})

export const getApiAlbumsIdCommentsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(CommentForApiContractSchema).array()['~standard'] },
})

export const postApiAlbumsIdCommentsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': CommentForApiContractSchema['~standard'] },
  response: { '~standard': CommentForApiContractSchema['~standard'] },
})

export const getApiAlbumsIdReviewsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: { '~standard': type({ 'languageCode?': 'string' })['~standard'] },
  response: { '~standard': type(AlbumReviewContractSchema).array()['~standard'] },
})

export const postApiAlbumsIdReviewsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': AlbumReviewContractSchema['~standard'] },
  response: { '~standard': AlbumReviewContractSchema['~standard'] },
})

export const deleteApiAlbumsIdReviewsReviewIdHandler = defineHandler({
  param: {
    '~standard': type({
      reviewId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      id: 'string',
    })['~standard'],
  },
})

export const getApiAlbumsIdTracksHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'fields?': SongOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
    })['~standard'],
  },
  response: { '~standard': type(SongInAlbumForApiContractSchema).array()['~standard'] },
})

export const getApiAlbumsIdTracksFieldsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'field[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'discNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'lang?': ContentLanguagePreferenceSchema,
    })['~standard'],
  },
  response: { '~standard': type(type({ '[string]': 'string' })).array()['~standard'] },
})

export const getApiAlbumsIdUserCollectionsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({ 'languagePreference?': ContentLanguagePreferenceSchema })['~standard'],
  },
  response: { '~standard': type(AlbumForUserForApiContractSchema).array()['~standard'] },
})

export const getApiArtistsHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'artistTypes?': 'string',
      'allowBaseVoicebanks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'tagName[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'tagId[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'childTags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'followedByUserId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'status?': EntryStatusSchema,
      'advancedFilters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'filterType?': AdvancedFilterTypeSchema,
            'negate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            'param?': 'string | null',
            '+': 'reject',
          }),
        ).array(),
      ),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': ArtistSortRuleSchema,
      'preferAccurateMatches?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'nameMatchMode?': NameMatchModeSchema,
      'fields?': ArtistOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
    })['~standard'],
  },
  response: { '~standard': ArtistForApiContractPartialFindResultSchema['~standard'] },
})

export const postApiArtistsCommentsCommentIdHandler = defineHandler({
  param: {
    '~standard': type({
      commentId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': CommentForApiContractSchema['~standard'] },
})

export const deleteApiArtistsCommentsCommentIdHandler = defineHandler({
  param: {
    '~standard': type({
      commentId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiArtistsNamesHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'nameMatchMode?': NameMatchModeSchema,
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string[]')['~standard'] },
})

export const getApiArtistsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'fields?': ArtistOptionalFieldsSchema,
      'relations?': ArtistRelationsFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
    })['~standard'],
  },
  response: { '~standard': ArtistForApiContractSchema['~standard'] },
})

export const deleteApiArtistsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: { '~standard': type({ 'notes?': 'string' })['~standard'] },
})

export const getApiArtistsIdCommentsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(CommentForApiContractSchema).array()['~standard'] },
})

export const postApiArtistsIdCommentsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': CommentForApiContractSchema['~standard'] },
  response: { '~standard': CommentForApiContractSchema['~standard'] },
})

export const getApiCommentsHandler = defineHandler({
  query: {
    '~standard': type({
      'before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'userId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'entryType?': EntryTypeSchema,
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': CommentOptionalFieldsSchema,
      'entryFields?': EntryOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
      'sortRule?': CommentSortRuleSchema,
    })['~standard'],
  },
  response: { '~standard': CommentForApiContractPartialFindResultSchema['~standard'] },
})

export const getApiCommentsEntryTypeCommentsHandler = defineHandler({
  param: { '~standard': type({ entryType: EntryTypeSchema })['~standard'] },
  query: {
    '~standard': type({
      'entryId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': CommentForApiContractPartialFindResultSchema['~standard'] },
})

export const postApiCommentsEntryTypeCommentsHandler = defineHandler({
  param: { '~standard': type({ entryType: EntryTypeSchema })['~standard'] },
  json: { '~standard': CommentForApiContractSchema['~standard'] },
  response: { '~standard': CommentForApiContractSchema['~standard'] },
})

export const postApiCommentsEntryTypeCommentsCommentIdHandler = defineHandler({
  param: {
    '~standard': type({
      entryType: EntryTypeSchema,
      commentId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': CommentForApiContractSchema['~standard'] },
})

export const deleteApiCommentsEntryTypeCommentsCommentIdHandler = defineHandler({
  param: {
    '~standard': type({
      entryType: EntryTypeSchema,
      commentId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const postApiDiscussionsCommentsCommentIdHandler = defineHandler({
  param: {
    '~standard': type({
      commentId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': CommentForApiContractSchema['~standard'] },
})

export const deleteApiDiscussionsCommentsCommentIdHandler = defineHandler({
  param: {
    '~standard': type({
      commentId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiDiscussionsFoldersHandler = defineHandler({
  query: { '~standard': type({ 'fields?': DiscussionFolderOptionalFieldsSchema })['~standard'] },
  response: { '~standard': type(DiscussionFolderContractSchema).array()['~standard'] },
})

export const postApiDiscussionsFoldersHandler = defineHandler({
  json: { '~standard': DiscussionFolderContractSchema['~standard'] },
  response: { '~standard': DiscussionFolderContractSchema['~standard'] },
})

export const getApiDiscussionsFoldersFolderIdTopicsHandler = defineHandler({
  param: {
    '~standard': type({
      folderId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: { '~standard': type({ 'fields?': DiscussionTopicOptionalFieldsSchema })['~standard'] },
  response: { '~standard': type(DiscussionTopicContractSchema).array()['~standard'] },
})

export const postApiDiscussionsFoldersFolderIdTopicsHandler = defineHandler({
  param: {
    '~standard': type({
      folderId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': DiscussionTopicContractSchema['~standard'] },
  response: { '~standard': DiscussionTopicContractSchema['~standard'] },
})

export const getApiDiscussionsTopicsHandler = defineHandler({
  query: {
    '~standard': type({
      'folderId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': DiscussionTopicSortRuleSchema,
      'fields?': DiscussionTopicOptionalFieldsSchema,
    })['~standard'],
  },
  response: { '~standard': DiscussionTopicContractPartialFindResultSchema['~standard'] },
})

export const getApiDiscussionsTopicsTopicIdHandler = defineHandler({
  param: {
    '~standard': type({
      topicId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: { '~standard': type({ 'fields?': DiscussionTopicOptionalFieldsSchema })['~standard'] },
  response: { '~standard': DiscussionTopicContractSchema['~standard'] },
})

export const postApiDiscussionsTopicsTopicIdHandler = defineHandler({
  param: {
    '~standard': type({
      topicId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': DiscussionTopicContractSchema['~standard'] },
})

export const deleteApiDiscussionsTopicsTopicIdHandler = defineHandler({
  param: {
    '~standard': type({
      topicId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const postApiDiscussionsTopicsTopicIdCommentsHandler = defineHandler({
  param: {
    '~standard': type({
      topicId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': CommentForApiContractSchema['~standard'] },
  response: { '~standard': CommentForApiContractSchema['~standard'] },
})

export const getApiEntriesHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'tagName[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'tagId[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'childTags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'entryTypes?': EntryTypesSchema,
      'status?': EntryStatusSchema,
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': EntrySortRuleSchema,
      'nameMatchMode?': NameMatchModeSchema,
      'fields?': EntryOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
    })['~standard'],
  },
  response: { '~standard': EntryForApiContractPartialFindResultSchema['~standard'] },
})

export const getApiEntriesNamesHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'nameMatchMode?': NameMatchModeSchema,
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string[]')['~standard'] },
})

export const getApiEntryTypesEntryTypeSubTypeTagHandler = defineHandler({
  param: { '~standard': type({ entryType: EntryTypeSchema, subType: 'string' })['~standard'] },
  query: { '~standard': type({ 'fields?': TagOptionalFieldsSchema })['~standard'] },
  response: { '~standard': TagForApiContractSchema['~standard'] },
})

export const getApiPvsForSongsHandler = defineHandler({
  query: {
    '~standard': type({
      'name?': 'string',
      'author?': 'string',
      'service?': PVServiceSchema,
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'lang?': ContentLanguagePreferenceSchema,
    })['~standard'],
  },
  response: { '~standard': PVForSongContractPartialFindResultSchema['~standard'] },
})

export const getApiReleaseEventSeriesHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'fields?': ReleaseEventSeriesOptionalFieldsSchema,
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'nameMatchMode?': NameMatchModeSchema,
      'lang?': ContentLanguagePreferenceSchema,
    })['~standard'],
  },
  response: { '~standard': ReleaseEventSeriesForApiContractPartialFindResultSchema['~standard'] },
})

export const getApiReleaseEventSeriesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'fields?': ReleaseEventSeriesOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
    })['~standard'],
  },
  response: { '~standard': ReleaseEventSeriesForApiContractSchema['~standard'] },
})

export const deleteApiReleaseEventSeriesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'notes?': 'string',
      'hardDelete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getApiReleaseEventSeriesIdForEditHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ReleaseEventSeriesForEditForApiContractSchema['~standard'] },
})

export const getApiReleaseEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'nameMatchMode?': NameMatchModeSchema,
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'afterDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'beforeDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'category?': EventCategorySchema,
      'userCollectionId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'tagId[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'childTags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'artistId[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'childVoicebanks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeMembers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'status?': EntryStatusSchema,
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': EventSortRuleSchema,
      'fields?': ReleaseEventOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
      'sortDirection?': SortDirectionSchema,
    })['~standard'],
  },
  response: { '~standard': ReleaseEventForApiContractPartialFindResultSchema['~standard'] },
})

export const getApiReleaseEventsNamesHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string[]')['~standard'] },
})

export const getApiReleaseEventsEventIdAlbumsHandler = defineHandler({
  param: {
    '~standard': type({
      eventId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'fields?': AlbumOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
    })['~standard'],
  },
  response: { '~standard': type(AlbumForApiContractSchema).array()['~standard'] },
})

export const getApiReleaseEventsEventIdPublishedSongsHandler = defineHandler({
  param: {
    '~standard': type({
      eventId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'fields?': SongOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
    })['~standard'],
  },
  response: { '~standard': type(SongForApiContractSchema).array()['~standard'] },
})

export const postApiReleaseEventsEventIdReportsHandler = defineHandler({
  param: {
    '~standard': type({
      eventId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'reportType?': EventReportTypeSchema,
      'notes?': 'string',
      'versionNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiReleaseEventsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'fields?': ReleaseEventOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
    })['~standard'],
  },
  response: { '~standard': ReleaseEventForApiContractSchema['~standard'] },
})

export const deleteApiReleaseEventsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'notes?': 'string',
      'hardDelete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getApiResourcesCultureCodeHandler = defineHandler({
  param: { '~standard': type({ cultureCode: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'setNames[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type({ '[string]': type({ '[string]': 'string' }) })['~standard'] },
})

export const postApiSongListsHandler = defineHandler({
  json: { '~standard': SongListForEditForApiContractSchema['~standard'] },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const postApiSongListsCommentsCommentIdHandler = defineHandler({
  param: {
    '~standard': type({
      commentId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': CommentForApiContractSchema['~standard'] },
})

export const deleteApiSongListsCommentsCommentIdHandler = defineHandler({
  param: {
    '~standard': type({
      commentId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiSongListsFeaturedHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'tagId[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'childTags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'nameMatchMode?': NameMatchModeSchema,
      'featuredCategory?': SongListFeaturedCategorySchema,
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': SongListSortRuleSchema,
      'fields?': SongListOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
    })['~standard'],
  },
  response: { '~standard': SongListForApiContractPartialFindResultSchema['~standard'] },
})

export const getApiSongListsFeaturedNamesHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'nameMatchMode?': NameMatchModeSchema,
      'featuredCategory?': SongListFeaturedCategorySchema,
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string[]')['~standard'] },
})

export const deleteApiSongListsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'notes?': 'string',
      'hardDelete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getApiSongListsListIdCommentsHandler = defineHandler({
  param: {
    '~standard': type({
      listId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': CommentForApiContractPartialFindResultSchema['~standard'] },
})

export const postApiSongListsListIdCommentsHandler = defineHandler({
  param: {
    '~standard': type({
      listId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': CommentForApiContractSchema['~standard'] },
  response: { '~standard': CommentForApiContractSchema['~standard'] },
})

export const getApiSongListsListIdSongsHandler = defineHandler({
  param: {
    '~standard': type({
      listId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'query?': 'string',
      'songTypes?': 'string',
      'pvServices?': PVServicesSchema,
      'tagId[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'artistId[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'childVoicebanks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'advancedFilters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'filterType?': AdvancedFilterTypeSchema,
            'negate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            'param?': 'string | null',
            '+': 'reject',
          }),
        ).array(),
      ),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': SongSortRuleSchema,
      'nameMatchMode?': NameMatchModeSchema,
      'fields?': SongOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
    })['~standard'],
  },
  response: { '~standard': SongInListForApiContractPartialFindResultSchema['~standard'] },
})

export const getApiSongsHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'songTypes?': 'string',
      'afterDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'beforeDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'tagName[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'tagId[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'childTags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'unifyTypesAndTags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'artistId[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'artistParticipationStatus?': ArtistAlbumParticipationStatusSchema,
      'childVoicebanks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeMembers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'onlyWithPvs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'pvServices?': PVServicesSchema,
      'since?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'minScore?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'userCollectionId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'releaseEventId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'parentSongId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'status?': EntryStatusSchema,
      'advancedFilters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'filterType?': AdvancedFilterTypeSchema,
            'negate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            'param?': 'string | null',
            '+': 'reject',
          }),
        ).array(),
      ),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': SongSortRuleSchema,
      'preferAccurateMatches?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'nameMatchMode?': NameMatchModeSchema,
      'fields?': SongOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
      'minMilliBpm?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxMilliBpm?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'minLength?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxLength?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': SongForApiContractPartialFindResultSchema['~standard'] },
})

export const getApiSongsByPvHandler = defineHandler({
  query: {
    '~standard': type({
      'pvService?': PVServiceSchema,
      'pvId?': 'string',
      'fields?': SongOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
    })['~standard'],
  },
  response: { '~standard': SongForApiContractSchema['~standard'] },
})

export const postApiSongsCommentsCommentIdHandler = defineHandler({
  param: {
    '~standard': type({
      commentId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': CommentForApiContractSchema['~standard'] },
})

export const deleteApiSongsCommentsCommentIdHandler = defineHandler({
  param: {
    '~standard': type({
      commentId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiSongsHighlightedHandler = defineHandler({
  query: {
    '~standard': type({
      'languagePreference?': ContentLanguagePreferenceSchema,
      'fields?': SongOptionalFieldsSchema,
    })['~standard'],
  },
  response: { '~standard': type(SongForApiContractSchema).array()['~standard'] },
})

export const getApiSongsLyricsLyricsIdHandler = defineHandler({
  param: {
    '~standard': type({
      lyricsId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': LyricsForSongContractSchema['~standard'] },
})

export const getApiSongsNamesHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'nameMatchMode?': NameMatchModeSchema,
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string[]')['~standard'] },
})

export const getApiSongsTopRatedHandler = defineHandler({
  query: {
    '~standard': type({
      'durationHours?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'startDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'filterBy?': TopSongsDateFilterTypeSchema,
      'vocalist?': SongVocalistSelectionSchema,
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'fields?': SongOptionalFieldsSchema,
      'languagePreference?': ContentLanguagePreferenceSchema,
    })['~standard'],
  },
  response: { '~standard': type(SongForApiContractSchema).array()['~standard'] },
})

export const getApiSongsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'fields?': SongOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
    })['~standard'],
  },
  response: { '~standard': SongForApiContractSchema['~standard'] },
})

export const deleteApiSongsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: { '~standard': type({ 'notes?': 'string' })['~standard'] },
})

export const getApiSongsIdCommentsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(CommentForApiContractSchema).array()['~standard'] },
})

export const postApiSongsIdCommentsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': CommentForApiContractSchema['~standard'] },
  response: { '~standard': CommentForApiContractSchema['~standard'] },
})

export const getApiSongsIdDerivedHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'fields?': SongOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
    })['~standard'],
  },
  response: { '~standard': type(SongForApiContractSchema).array()['~standard'] },
})

export const getApiSongsIdRatingsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'userFields?': UserOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
    })['~standard'],
  },
  response: { '~standard': type(RatedSongForUserForApiContractSchema).array()['~standard'] },
})

export const postApiSongsIdRatingsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': SongRatingContractSchema['~standard'] },
})

export const getApiSongsIdRelatedHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'fields?': SongOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
    })['~standard'],
  },
  response: { '~standard': RelatedSongsContractSchema['~standard'] },
})

export const getApiTagsHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'allowChildren?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'categoryName?': 'string',
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'nameMatchMode?': NameMatchModeSchema,
      'sort?': TagSortRuleSchema,
      'preferAccurateMatches?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'fields?': TagOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
      'target?': TagTargetTypesSchema,
    })['~standard'],
  },
  response: { '~standard': TagForApiContractPartialFindResultSchema['~standard'] },
})

export const postApiTagsHandler = defineHandler({
  query: { '~standard': type({ 'name?': 'string' })['~standard'] },
  response: { '~standard': TagBaseContractSchema['~standard'] },
})

export const getApiTagsByNameNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': TagOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
    })['~standard'],
  },
  response: { '~standard': TagForApiContractSchema['~standard'] },
})

export const getApiTagsCategoryNamesHandler = defineHandler({
  query: {
    '~standard': type({ 'query?': 'string', 'nameMatchMode?': NameMatchModeSchema })['~standard'],
  },
  response: { '~standard': type('string[]')['~standard'] },
})

export const postApiTagsCommentsCommentIdHandler = defineHandler({
  param: {
    '~standard': type({
      commentId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': CommentForApiContractSchema['~standard'] },
})

export const deleteApiTagsCommentsCommentIdHandler = defineHandler({
  param: {
    '~standard': type({
      commentId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiTagsNamesHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'allowAliases?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string[]')['~standard'] },
})

export const getApiTagsTopHandler = defineHandler({
  query: {
    '~standard': type({
      'categoryName?': 'string',
      'entryType?': EntryTypeSchema,
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'lang?': ContentLanguagePreferenceSchema,
    })['~standard'],
  },
  response: { '~standard': type(TagBaseContractSchema).array()['~standard'] },
})

export const getApiTagsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'fields?': TagOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
    })['~standard'],
  },
  response: { '~standard': TagForApiContractSchema['~standard'] },
})

export const deleteApiTagsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'notes?': 'string',
      'hardDelete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getApiTagsTagIdChildrenHandler = defineHandler({
  param: {
    '~standard': type({
      tagId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'fields?': TagOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
    })['~standard'],
  },
  response: { '~standard': type(TagForApiContractSchema).array()['~standard'] },
})

export const getApiTagsTagIdCommentsHandler = defineHandler({
  param: {
    '~standard': type({
      tagId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': CommentForApiContractPartialFindResultSchema['~standard'] },
})

export const postApiTagsTagIdCommentsHandler = defineHandler({
  param: {
    '~standard': type({
      tagId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': CommentForApiContractSchema['~standard'] },
  response: { '~standard': CommentForApiContractSchema['~standard'] },
})

export const postApiTagsTagIdReportsHandler = defineHandler({
  param: {
    '~standard': type({
      tagId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'reportType?': TagReportTypeSchema,
      'notes?': 'string',
      'versionNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiUsersHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'groups?': UserGroupIdSchema,
      'joinDateAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'joinDateBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'nameMatchMode?': NameMatchModeSchema,
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': UserSortRuleSchema,
      'includeDisabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'onlyVerified?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'knowsLanguage?': 'string',
      'fields?': UserOptionalFieldsSchema,
    })['~standard'],
  },
  response: { '~standard': UserForApiContractPartialFindResultSchema['~standard'] },
})

export const getApiUsersCurrentHandler = defineHandler({
  query: { '~standard': type({ 'fields?': UserOptionalFieldsSchema })['~standard'] },
  response: { '~standard': UserForApiContractSchema['~standard'] },
})

export const getApiUsersCurrentAlbumCollectionStatusesAlbumIdHandler = defineHandler({
  param: {
    '~standard': type({
      albumId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': AlbumForUserForApiContractSchema['~standard'] },
})

export const postApiUsersCurrentAlbumsAlbumIdHandler = defineHandler({
  param: {
    '~standard': type({
      albumId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'collectionStatus?': PurchaseStatusSchema,
      'mediaType?': MediaTypeSchema,
      'rating?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getApiUsersCurrentFollowedArtistsArtistIdHandler = defineHandler({
  param: {
    '~standard': type({
      artistId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ArtistForUserForApiContractSchema['~standard'] },
})

export const postApiUsersCurrentFollowedTagsTagIdHandler = defineHandler({
  param: {
    '~standard': type({
      tagId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const deleteApiUsersCurrentFollowedTagsTagIdHandler = defineHandler({
  param: {
    '~standard': type({
      tagId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiUsersCurrentRatedSongsSongIdHandler = defineHandler({
  param: {
    '~standard': type({
      songId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': SongVoteRatingSchema['~standard'] },
})

export const postApiUsersCurrentRefreshEntryEditHandler = defineHandler({
  query: {
    '~standard': type({
      'entryType?': EntryTypeSchema,
      'entryId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': EntryEditDataContractSchema['~standard'] },
})

export const postApiUsersCurrentSongTagsSongIdHandler = defineHandler({
  param: {
    '~standard': type({
      songId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiUsersMessagesMessageIdHandler = defineHandler({
  param: {
    '~standard': type({
      messageId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': UserMessageContractSchema['~standard'] },
})

export const getApiUsersNamesHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'nameMatchMode?': NameMatchModeSchema,
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'includeDisabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type('string[]')['~standard'] },
})

export const postApiUsersProfileCommentsCommentIdHandler = defineHandler({
  param: {
    '~standard': type({
      commentId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': CommentForApiContractSchema['~standard'] },
})

export const deleteApiUsersProfileCommentsCommentIdHandler = defineHandler({
  param: {
    '~standard': type({
      commentId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiUsersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: { '~standard': type({ 'fields?': UserOptionalFieldsSchema })['~standard'] },
  response: { '~standard': UserForApiContractSchema['~standard'] },
})

export const getApiUsersIdAlbumCollectionStatusesAlbumIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      albumId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': AlbumForUserForApiContractSchema['~standard'] },
})

export const getApiUsersIdAlbumsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'query?': 'string',
      'tagId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'tag?': 'string',
      'artistId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'purchaseStatuses?': PurchaseStatusesSchema,
      'releaseEventId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'albumTypes?': DiscTypeSchema,
      'advancedFilters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'filterType?': AdvancedFilterTypeSchema,
            'negate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            'param?': 'string | null',
            '+': 'reject',
          }),
        ).array(),
      ),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': AlbumSortRuleSchema,
      'nameMatchMode?': NameMatchModeSchema,
      'fields?': AlbumOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
      'mediaType?': MediaTypeSchema,
    })['~standard'],
  },
  response: { '~standard': AlbumForUserForApiContractPartialFindResultSchema['~standard'] },
})

export const getApiUsersIdEventsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({ 'relationshipType?': UserEventRelationshipTypeSchema })['~standard'],
  },
  response: { '~standard': type(ReleaseEventForApiContractSchema).array()['~standard'] },
})

export const getApiUsersIdFollowedArtistsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'query?': 'string',
      'tagId[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'artistType?': ArtistTypeSchema,
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': ArtistSortRuleSchema,
      'nameMatchMode?': NameMatchModeSchema,
      'fields?': ArtistOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
    })['~standard'],
  },
  response: { '~standard': ArtistForUserForApiContractPartialFindResultSchema['~standard'] },
})

export const getApiUsersIdFollowedArtistsArtistIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      artistId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ArtistForUserForApiContractSchema['~standard'] },
})

export const getApiUsersIdMessagesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'inbox?': UserInboxTypeSchema,
      'unread?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'anotherUserId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': UserMessageContractPartialFindResultSchema['~standard'] },
})

export const postApiUsersIdMessagesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': UserMessageContractSchema['~standard'] },
  response: { '~standard': UserMessageContractSchema['~standard'] },
})

export const deleteApiUsersIdMessagesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'messageId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
    })['~standard'],
  },
})

export const getApiUsersIdProfileCommentsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': CommentForApiContractPartialFindResultSchema['~standard'] },
})

export const postApiUsersIdProfileCommentsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': CommentForApiContractSchema['~standard'] },
  response: { '~standard': CommentForApiContractSchema['~standard'] },
})

export const getApiUsersIdRatedSongsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'query?': 'string',
      'tagName?': 'string',
      'tagId[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'artistId[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'childVoicebanks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'artistGrouping?': LogicalGroupingSchema,
      'rating?': SongVoteRatingSchema,
      'songListId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'groupByRating?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'pvServices?': PVServicesSchema,
      'advancedFilters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'filterType?': AdvancedFilterTypeSchema,
            'negate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            'param?': 'string | null',
            '+': 'reject',
          }),
        ).array(),
      ),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': RatedSongForUserSortRuleSchema,
      'nameMatchMode?': NameMatchModeSchema,
      'fields?': SongOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
    })['~standard'],
  },
  response: { '~standard': RatedSongForUserForApiContractPartialFindResultSchema['~standard'] },
})

export const getApiUsersIdRatedSongsSongIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      songId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': SongVoteRatingSchema['~standard'] },
})

export const postApiUsersIdReportsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': CreateReportModelSchema['~standard'] },
  response: { '~standard': type('boolean')['~standard'] },
})

export const postApiUsersIdSettingsSettingNameHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      settingName: 'string',
    })['~standard'],
  },
  json: { '~standard': type('string')['~standard'] },
})

export const getApiUsersIdSongListsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'query?': 'string',
      'tagId[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'childTags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'nameMatchMode?': NameMatchModeSchema,
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': SongListSortRuleSchema,
      'fields?': SongListOptionalFieldsSchema,
    })['~standard'],
  },
  response: { '~standard': SongListForApiContractPartialFindResultSchema['~standard'] },
})

export const getApiVenuesHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'fields?': VenueOptionalFieldsSchema,
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'nameMatchMode?': NameMatchModeSchema,
      'lang?': ContentLanguagePreferenceSchema,
      'sortRule?': VenueSortRuleSchema,
      'latitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'longitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'radius?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'distanceUnit?': DistanceUnitSchema,
    })['~standard'],
  },
  response: { '~standard': VenueForApiContractPartialFindResultSchema['~standard'] },
})

export const deleteApiVenuesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'notes?': 'string',
      'hardDelete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const postApiVenuesIdReportsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'reportType?': VenueReportTypeSchema,
      'notes?': 'string',
      'versionNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})
