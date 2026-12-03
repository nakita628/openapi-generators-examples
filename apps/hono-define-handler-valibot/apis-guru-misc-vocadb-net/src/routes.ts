import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const UserGroupIdSchema = v.picklist([
  'Nothing',
  'Limited',
  'Regular',
  'Trusted',
  'Moderator',
  'Admin',
])

export type UserGroupId = v.InferOutput<typeof UserGroupIdSchema>

export const UserLanguageProficiencySchema = v.picklist([
  'Nothing',
  'Basics',
  'Intermediate',
  'Advanced',
  'Native',
])

export type UserLanguageProficiency = v.InferOutput<typeof UserLanguageProficiencySchema>

export const UserKnownLanguageContractSchema = v.partial(
  v.strictObject({
    cultureCode: v.nullable(v.string()),
    proficiency: UserLanguageProficiencySchema,
  }),
)

export type UserKnownLanguageContract = v.InferOutput<typeof UserKnownLanguageContractSchema>

export const EntryThumbForApiContractSchema = v.partial(
  v.strictObject({
    mime: v.nullable(v.string()),
    name: v.nullable(v.string()),
    urlOriginal: v.nullable(v.string()),
    urlSmallThumb: v.nullable(v.string()),
    urlThumb: v.nullable(v.string()),
    urlTinyThumb: v.nullable(v.string()),
  }),
)

export type EntryThumbForApiContract = v.InferOutput<typeof EntryThumbForApiContractSchema>

export const OldUsernameContractSchema = v.partial(
  v.strictObject({
    date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    oldName: v.nullable(v.string()),
  }),
)

export type OldUsernameContract = v.InferOutput<typeof OldUsernameContractSchema>

export const UserForApiContractSchema = v.partial(
  v.strictObject({
    active: v.boolean(),
    groupId: UserGroupIdSchema,
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    knownLanguages: v.nullable(v.array(UserKnownLanguageContractSchema)),
    mainPicture: EntryThumbForApiContractSchema,
    memberSince: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    name: v.nullable(v.string()),
    oldUsernames: v.nullable(v.array(OldUsernameContractSchema)),
    verifiedArtist: v.boolean(),
  }),
)

export type UserForApiContract = v.InferOutput<typeof UserForApiContractSchema>

export const EntryStatusSchema = v.picklist(['Draft', 'Finished', 'Approved', 'Locked'])

export type EntryStatus = v.InferOutput<typeof EntryStatusSchema>

export const ArchivedObjectVersionForApiContractSchema = v.partial(
  v.strictObject({
    agentName: v.nullable(v.string()),
    anythingChanged: v.boolean(),
    author: UserForApiContractSchema,
    changedFields: v.nullable(v.array(v.string())),
    created: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    hidden: v.boolean(),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    isSnapshot: v.boolean(),
    notes: v.nullable(v.string()),
    reason: v.nullable(v.string()),
    status: EntryStatusSchema,
    version: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ArchivedObjectVersionForApiContract = v.InferOutput<
  typeof ArchivedObjectVersionForApiContractSchema
>

export const EntryEditEventSchema = v.picklist(['Created', 'Updated', 'Deleted', 'Restored'])

export type EntryEditEvent = v.InferOutput<typeof EntryEditEventSchema>

export const ArtistTypeSchema = v.picklist([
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

export type ArtistType = v.InferOutput<typeof ArtistTypeSchema>

export const ContentLanguageSelectionSchema = v.picklist([
  'Unspecified',
  'Japanese',
  'Romaji',
  'English',
])

export type ContentLanguageSelection = v.InferOutput<typeof ContentLanguageSelectionSchema>

export const DiscTypeSchema = v.picklist([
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

export type DiscType = v.InferOutput<typeof DiscTypeSchema>

export const EntryTypeSchema = v.picklist([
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

export type EntryType = v.InferOutput<typeof EntryTypeSchema>

export const EventCategorySchema = v.picklist([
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

export type EventCategory = v.InferOutput<typeof EventCategorySchema>

export const LocalizedStringContractSchema = v.partial(
  v.strictObject({ language: ContentLanguageSelectionSchema, value: v.nullable(v.string()) }),
)

export type LocalizedStringContract = v.InferOutput<typeof LocalizedStringContractSchema>

export const PVExtendedMetadataSchema = v.partial(v.strictObject({ json: v.nullable(v.string()) }))

export type PVExtendedMetadata = v.InferOutput<typeof PVExtendedMetadataSchema>

export const PVTypeSchema = v.picklist(['Original', 'Reprint', 'Other'])

export type PVType = v.InferOutput<typeof PVTypeSchema>

export const PVServiceSchema = v.picklist([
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

export type PVService = v.InferOutput<typeof PVServiceSchema>

export const PVContractSchema = v.partial(
  v.strictObject({
    author: v.nullable(v.string()),
    createdBy: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    disabled: v.boolean(),
    extendedMetadata: PVExtendedMetadataSchema,
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    length: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    publishDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    pvId: v.nullable(v.string()),
    pvType: PVTypeSchema,
    service: PVServiceSchema,
    thumbUrl: v.nullable(v.string()),
    url: v.nullable(v.string()),
  }),
)

export type PVContract = v.InferOutput<typeof PVContractSchema>

export const SongListFeaturedCategorySchema = v.picklist([
  'Nothing',
  'Concerts',
  'VocaloidRanking',
  'Pools',
  'Other',
])

export type SongListFeaturedCategory = v.InferOutput<typeof SongListFeaturedCategorySchema>

export const SongTypeSchema = v.picklist([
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

export type SongType = v.InferOutput<typeof SongTypeSchema>

export const TagBaseContractSchema = v.partial(
  v.strictObject({
    additionalNames: v.nullable(v.string()),
    categoryName: v.nullable(v.string()),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    urlSlug: v.nullable(v.string()),
  }),
)

export type TagBaseContract = v.InferOutput<typeof TagBaseContractSchema>

export const TagUsageForApiContractSchema = v.partial(
  v.strictObject({
    count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    tag: TagBaseContractSchema,
  }),
)

export type TagUsageForApiContract = v.InferOutput<typeof TagUsageForApiContractSchema>

export const WebLinkCategorySchema = v.picklist(['Official', 'Commercial', 'Reference', 'Other'])

export type WebLinkCategory = v.InferOutput<typeof WebLinkCategorySchema>

export const ArchivedWebLinkContractSchema = v.partial(
  v.strictObject({
    category: WebLinkCategorySchema,
    description: v.nullable(v.string()),
    disabled: v.boolean(),
    url: v.nullable(v.string()),
  }),
)

export type ArchivedWebLinkContract = v.InferOutput<typeof ArchivedWebLinkContractSchema>

export const EntryForApiContractSchema = v.partial(
  v.strictObject({
    activityDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    additionalNames: v.nullable(v.string()),
    artistString: v.nullable(v.string()),
    artistType: ArtistTypeSchema,
    createDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    defaultName: v.nullable(v.string()),
    defaultNameLanguage: ContentLanguageSelectionSchema,
    description: v.nullable(v.string()),
    discType: DiscTypeSchema,
    entryType: EntryTypeSchema,
    eventCategory: EventCategorySchema,
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    mainPicture: EntryThumbForApiContractSchema,
    name: v.nullable(v.string()),
    names: v.nullable(v.array(LocalizedStringContractSchema)),
    pvs: v.nullable(v.array(PVContractSchema)),
    releaseEventSeriesName: v.nullable(v.string()),
    songListFeaturedCategory: SongListFeaturedCategorySchema,
    songType: SongTypeSchema,
    status: EntryStatusSchema,
    tagCategoryName: v.nullable(v.string()),
    tags: v.nullable(v.array(TagUsageForApiContractSchema)),
    urlSlug: v.nullable(v.string()),
    version: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    webLinks: v.nullable(v.array(ArchivedWebLinkContractSchema)),
  }),
)

export type EntryForApiContract = v.InferOutput<typeof EntryForApiContractSchema>

export const ActivityEntryForApiContractSchema = v.partial(
  v.strictObject({
    archivedVersion: ArchivedObjectVersionForApiContractSchema,
    author: UserForApiContractSchema,
    createDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    editEvent: EntryEditEventSchema,
    entry: EntryForApiContractSchema,
  }),
)

export type ActivityEntryForApiContract = v.InferOutput<typeof ActivityEntryForApiContractSchema>

export const ActivityEntryForApiContractPartialFindResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(ActivityEntryForApiContractSchema)),
    term: v.nullable(v.string()),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ActivityEntryForApiContractPartialFindResult = v.InferOutput<
  typeof ActivityEntryForApiContractPartialFindResultSchema
>

export const ActivityEntryOptionalFieldsSchema = v.picklist(['None', 'ArchivedVersion', 'Entry'])

export type ActivityEntryOptionalFields = v.InferOutput<typeof ActivityEntryOptionalFieldsSchema>

export const ActivityEntrySortRuleSchema = v.picklist(['CreateDateDescending', 'CreateDate'])

export type ActivityEntrySortRule = v.InferOutput<typeof ActivityEntrySortRuleSchema>

export const AdvancedFilterTypeSchema = v.picklist([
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

export type AdvancedFilterType = v.InferOutput<typeof AdvancedFilterTypeSchema>

export const AdvancedSearchFilterParamsSchema = v.partial(
  v.strictObject({
    filterType: AdvancedFilterTypeSchema,
    negate: v.boolean(),
    param: v.nullable(v.string()),
  }),
)

export type AdvancedSearchFilterParams = v.InferOutput<typeof AdvancedSearchFilterParamsSchema>

export const OptionalDateTimeContractSchema = v.partial(
  v.strictObject({
    day: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    formatted: v.nullable(v.string()),
    isEmpty: v.boolean(),
    month: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    year: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  }),
)

export type OptionalDateTimeContract = v.InferOutput<typeof OptionalDateTimeContractSchema>

export const ArtistContractSchema = v.partial(
  v.strictObject({
    additionalNames: v.nullable(v.string()),
    artistType: ArtistTypeSchema,
    deleted: v.boolean(),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    pictureMime: v.nullable(v.string()),
    releaseDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    status: EntryStatusSchema,
    version: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ArtistContract = v.InferOutput<typeof ArtistContractSchema>

export const ArtistEventRolesSchema = v.picklist([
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

export type ArtistEventRoles = v.InferOutput<typeof ArtistEventRolesSchema>

export const ArtistForEventContractSchema = v.partial(
  v.strictObject({
    artist: ArtistContractSchema,
    effectiveRoles: ArtistEventRolesSchema,
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    roles: ArtistEventRolesSchema,
  }),
)

export type ArtistForEventContract = v.InferOutput<typeof ArtistForEventContractSchema>

export const WebLinkContractSchema = v.partial(
  v.strictObject({
    category: WebLinkCategorySchema,
    description: v.nullable(v.string()),
    descriptionOrUrl: v.nullable(v.string()),
    disabled: v.boolean(),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    url: v.nullable(v.string()),
  }),
)

export type WebLinkContract = v.InferOutput<typeof WebLinkContractSchema>

export const ReleaseEventSeriesContractSchema = v.partial(
  v.strictObject({
    additionalNames: v.nullable(v.string()),
    category: EventCategorySchema,
    deleted: v.boolean(),
    description: v.nullable(v.string()),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    pictureMime: v.nullable(v.string()),
    status: EntryStatusSchema,
    urlSlug: v.nullable(v.string()),
    version: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    webLinks: v.nullable(v.array(WebLinkContractSchema)),
  }),
)

export type ReleaseEventSeriesContract = v.InferOutput<typeof ReleaseEventSeriesContractSchema>

export const SongListBaseContractSchema = v.partial(
  v.strictObject({
    featuredCategory: SongListFeaturedCategorySchema,
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
  }),
)

export type SongListBaseContract = v.InferOutput<typeof SongListBaseContractSchema>

export const OptionalGeoPointContractSchema = v.partial(
  v.strictObject({
    formatted: v.nullable(v.string()),
    hasValue: v.boolean(),
    latitude: v.nullable(v.number()),
    longitude: v.nullable(v.number()),
  }),
)

export type OptionalGeoPointContract = v.InferOutput<typeof OptionalGeoPointContractSchema>

export const VenueContractSchema = v.partial(
  v.strictObject({
    additionalNames: v.nullable(v.string()),
    address: v.nullable(v.string()),
    addressCountryCode: v.nullable(v.string()),
    coordinates: OptionalGeoPointContractSchema,
    deleted: v.boolean(),
    description: v.nullable(v.string()),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    status: EntryStatusSchema,
    version: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    webLinks: v.nullable(v.array(WebLinkContractSchema)),
  }),
)

export type VenueContract = v.InferOutput<typeof VenueContractSchema>

export const ReleaseEventContractSchema = v.partial(
  v.strictObject({
    additionalNames: v.nullable(v.string()),
    category: EventCategorySchema,
    customName: v.boolean(),
    date: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    deleted: v.boolean(),
    description: v.nullable(v.string()),
    endDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    hasVenueOrVenueName: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    inheritedCategory: EventCategorySchema,
    name: v.nullable(v.string()),
    pictureMime: v.nullable(v.string()),
    series: ReleaseEventSeriesContractSchema,
    songList: SongListBaseContractSchema,
    status: EntryStatusSchema,
    urlSlug: v.nullable(v.string()),
    venue: VenueContractSchema,
    venueName: v.nullable(v.string()),
    version: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ReleaseEventContract = v.InferOutput<typeof ReleaseEventContractSchema>

export const WebLinkForApiContractSchema = v.partial(
  v.strictObject({
    category: WebLinkCategorySchema,
    description: v.nullable(v.string()),
    descriptionOrUrl: v.nullable(v.string()),
    disabled: v.boolean(),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    url: v.nullable(v.string()),
  }),
)

export type WebLinkForApiContract = v.InferOutput<typeof WebLinkForApiContractSchema>

export const VenueForApiContractSchema = v.partial(
  v.strictObject({
    additionalNames: v.nullable(v.string()),
    address: v.nullable(v.string()),
    addressCountryCode: v.nullable(v.string()),
    coordinates: OptionalGeoPointContractSchema,
    deleted: v.boolean(),
    description: v.nullable(v.string()),
    events: v.nullable(v.array(ReleaseEventContractSchema)),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    names: v.nullable(v.array(LocalizedStringContractSchema)),
    status: EntryStatusSchema,
    version: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    webLinks: v.nullable(v.array(WebLinkForApiContractSchema)),
  }),
)

export type VenueForApiContract = v.InferOutput<typeof VenueForApiContractSchema>

export const ReleaseEventForApiContractSchema = v.partial(
  v.strictObject({
    additionalNames: v.nullable(v.string()),
    artists: v.nullable(v.array(ArtistForEventContractSchema)),
    category: EventCategorySchema,
    date: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    description: v.nullable(v.string()),
    endDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    mainPicture: EntryThumbForApiContractSchema,
    name: v.nullable(v.string()),
    names: v.nullable(v.array(LocalizedStringContractSchema)),
    pvs: v.nullable(v.array(PVContractSchema)),
    series: ReleaseEventSeriesContractSchema,
    seriesId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    seriesNumber: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    seriesSuffix: v.nullable(v.string()),
    songList: SongListBaseContractSchema,
    status: EntryStatusSchema,
    tags: v.nullable(v.array(TagUsageForApiContractSchema)),
    urlSlug: v.nullable(v.string()),
    venue: VenueForApiContractSchema,
    venueName: v.nullable(v.string()),
    version: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    webLinks: v.nullable(v.array(WebLinkForApiContractSchema)),
  }),
)

export type ReleaseEventForApiContract = v.InferOutput<typeof ReleaseEventForApiContractSchema>

export const AlbumContractSchema = v.partial(
  v.strictObject({
    additionalNames: v.nullable(v.string()),
    artistString: v.nullable(v.string()),
    coverPictureMime: v.nullable(v.string()),
    createDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    deleted: v.boolean(),
    discType: DiscTypeSchema,
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    ratingAverage: v.number(),
    ratingCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    releaseDate: OptionalDateTimeContractSchema,
    releaseEvent: ReleaseEventForApiContractSchema,
    status: EntryStatusSchema,
    version: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type AlbumContract = v.InferOutput<typeof AlbumContractSchema>

export const DiscMediaTypeSchema = v.picklist(['Audio', 'Video'])

export type DiscMediaType = v.InferOutput<typeof DiscMediaTypeSchema>

export const AlbumDiscPropertiesContractSchema = v.partial(
  v.strictObject({
    discNumber: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    mediaType: DiscMediaTypeSchema,
    name: v.nullable(v.string()),
  }),
)

export type AlbumDiscPropertiesContract = v.InferOutput<typeof AlbumDiscPropertiesContractSchema>

export const ArtistCategoriesSchema = v.picklist([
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

export type ArtistCategories = v.InferOutput<typeof ArtistCategoriesSchema>

export const ArtistRolesSchema = v.picklist([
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

export type ArtistRoles = v.InferOutput<typeof ArtistRolesSchema>

export const ArtistForAlbumForApiContractSchema = v.partial(
  v.strictObject({
    artist: ArtistContractSchema,
    categories: ArtistCategoriesSchema,
    effectiveRoles: ArtistRolesSchema,
    isSupport: v.boolean(),
    name: v.nullable(v.string()),
    roles: ArtistRolesSchema,
  }),
)

export type ArtistForAlbumForApiContract = v.InferOutput<typeof ArtistForAlbumForApiContractSchema>

export const AlbumIdentifierContractSchema = v.partial(
  v.strictObject({ value: v.nullable(v.string()) }),
)

export type AlbumIdentifierContract = v.InferOutput<typeof AlbumIdentifierContractSchema>

export const SongVoteRatingSchema = v.picklist(['Nothing', 'Dislike', 'Like', 'Favorite'])

export type SongVoteRating = v.InferOutput<typeof SongVoteRatingSchema>

export const ArtistForSongContractSchema = v.partial(
  v.strictObject({
    artist: ArtistContractSchema,
    categories: ArtistCategoriesSchema,
    effectiveRoles: ArtistRolesSchema,
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    isCustomName: v.boolean(),
    isSupport: v.boolean(),
    name: v.nullable(v.string()),
    roles: ArtistRolesSchema,
  }),
)

export type ArtistForSongContract = v.InferOutput<typeof ArtistForSongContractSchema>

export const TranslationTypeSchema = v.picklist(['Original', 'Romanized', 'Translation'])

export type TranslationType = v.InferOutput<typeof TranslationTypeSchema>

export const LyricsForSongContractSchema = v.strictObject({
  cultureCode: v.optional(v.nullable(v.string()), ''),
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  source: v.optional(v.nullable(v.string()), ''),
  translationType: v.optional(TranslationTypeSchema),
  url: v.optional(v.nullable(v.string()), ''),
  value: v.optional(v.nullable(v.string())),
})

export type LyricsForSongContract = v.InferOutput<typeof LyricsForSongContractSchema>

export const PVServicesSchema = v.picklist([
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

export type PVServices = v.InferOutput<typeof PVServicesSchema>

export const SongForApiContractSchema = v.partial(
  v.strictObject({
    additionalNames: v.nullable(v.string()),
    albums: v.nullable(v.array(AlbumContractSchema)),
    artistString: v.nullable(v.string()),
    artists: v.nullable(v.array(ArtistForSongContractSchema)),
    createDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    defaultName: v.nullable(v.string()),
    defaultNameLanguage: ContentLanguageSelectionSchema,
    deleted: v.boolean(),
    favoritedTimes: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    lengthSeconds: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    lyrics: v.nullable(v.array(LyricsForSongContractSchema)),
    mainPicture: EntryThumbForApiContractSchema,
    maxMilliBpm: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    mergedTo: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    minMilliBpm: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    name: v.nullable(v.string()),
    names: v.nullable(v.array(LocalizedStringContractSchema)),
    originalVersionId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    publishDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    pvServices: PVServicesSchema,
    pvs: v.nullable(v.array(PVContractSchema)),
    ratingScore: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    releaseEvent: ReleaseEventForApiContractSchema,
    songType: SongTypeSchema,
    status: EntryStatusSchema,
    tags: v.nullable(v.array(TagUsageForApiContractSchema)),
    thumbUrl: v.nullable(v.string()),
    version: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    webLinks: v.nullable(v.array(WebLinkForApiContractSchema)),
  }),
)

export type SongForApiContract = v.InferOutput<typeof SongForApiContractSchema>

export const SongInAlbumForApiContractSchema = v.partial(
  v.strictObject({
    discNumber: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    rating: SongVoteRatingSchema,
    song: SongForApiContractSchema,
    trackNumber: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type SongInAlbumForApiContract = v.InferOutput<typeof SongInAlbumForApiContractSchema>

export const AlbumForApiContractSchema = v.partial(
  v.strictObject({
    additionalNames: v.nullable(v.string()),
    artistString: v.nullable(v.string()),
    artists: v.nullable(v.array(ArtistForAlbumForApiContractSchema)),
    barcode: v.nullable(v.string()),
    catalogNumber: v.nullable(v.string()),
    createDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    defaultName: v.nullable(v.string()),
    defaultNameLanguage: ContentLanguageSelectionSchema,
    deleted: v.boolean(),
    description: v.nullable(v.string()),
    discType: DiscTypeSchema,
    discs: v.nullable(v.array(AlbumDiscPropertiesContractSchema)),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    identifiers: v.nullable(v.array(AlbumIdentifierContractSchema)),
    mainPicture: EntryThumbForApiContractSchema,
    mergedTo: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    names: v.nullable(v.array(LocalizedStringContractSchema)),
    pvs: v.nullable(v.array(PVContractSchema)),
    ratingAverage: v.number(),
    ratingCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    releaseDate: OptionalDateTimeContractSchema,
    releaseEvent: ReleaseEventForApiContractSchema,
    status: EntryStatusSchema,
    tags: v.nullable(v.array(TagUsageForApiContractSchema)),
    tracks: v.nullable(v.array(SongInAlbumForApiContractSchema)),
    version: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    webLinks: v.nullable(v.array(WebLinkForApiContractSchema)),
  }),
)

export type AlbumForApiContract = v.InferOutput<typeof AlbumForApiContractSchema>

export const AlbumForApiContractPartialFindResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(AlbumForApiContractSchema)),
    term: v.nullable(v.string()),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type AlbumForApiContractPartialFindResult = v.InferOutput<
  typeof AlbumForApiContractPartialFindResultSchema
>

export const MediaTypeSchema = v.picklist(['PhysicalDisc', 'DigitalDownload', 'Other'])

export type MediaType = v.InferOutput<typeof MediaTypeSchema>

export const PurchaseStatusSchema = v.picklist(['Nothing', 'Wishlisted', 'Ordered', 'Owned'])

export type PurchaseStatus = v.InferOutput<typeof PurchaseStatusSchema>

export const AlbumForUserForApiContractSchema = v.partial(
  v.strictObject({
    album: AlbumForApiContractSchema,
    mediaType: MediaTypeSchema,
    purchaseStatus: PurchaseStatusSchema,
    rating: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    user: UserForApiContractSchema,
  }),
)

export type AlbumForUserForApiContract = v.InferOutput<typeof AlbumForUserForApiContractSchema>

export const AlbumForUserForApiContractPartialFindResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(AlbumForUserForApiContractSchema)),
    term: v.nullable(v.string()),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type AlbumForUserForApiContractPartialFindResult = v.InferOutput<
  typeof AlbumForUserForApiContractPartialFindResultSchema
>

export const AlbumOptionalFieldsSchema = v.picklist([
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

export type AlbumOptionalFields = v.InferOutput<typeof AlbumOptionalFieldsSchema>

export const AlbumReviewContractSchema = v.partial(
  v.strictObject({
    albumId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    languageCode: v.nullable(v.string()),
    text: v.nullable(v.string()),
    title: v.nullable(v.string()),
    user: UserForApiContractSchema,
  }),
)

export type AlbumReviewContract = v.InferOutput<typeof AlbumReviewContractSchema>

export const AlbumSortRuleSchema = v.picklist([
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

export type AlbumSortRule = v.InferOutput<typeof AlbumSortRuleSchema>

export const ArtistAlbumParticipationStatusSchema = v.picklist([
  'Everything',
  'OnlyMainAlbums',
  'OnlyCollaborations',
])

export type ArtistAlbumParticipationStatus = v.InferOutput<
  typeof ArtistAlbumParticipationStatusSchema
>

export const ArtistLinkTypeSchema = v.picklist([
  'CharacterDesigner',
  'Group',
  'Illustrator',
  'Manager',
  'VoiceProvider',
])

export type ArtistLinkType = v.InferOutput<typeof ArtistLinkTypeSchema>

export const ArtistForArtistForApiContractSchema = v.partial(
  v.strictObject({ artist: ArtistContractSchema, linkType: ArtistLinkTypeSchema }),
)

export type ArtistForArtistForApiContract = v.InferOutput<
  typeof ArtistForArtistForApiContractSchema
>

export const ArtistRelationsForApiSchema = v.partial(
  v.strictObject({
    latestAlbums: v.nullable(v.array(AlbumForApiContractSchema)),
    latestEvents: v.nullable(v.array(ReleaseEventForApiContractSchema)),
    latestSongs: v.nullable(v.array(SongForApiContractSchema)),
    popularAlbums: v.nullable(v.array(AlbumForApiContractSchema)),
    popularSongs: v.nullable(v.array(SongForApiContractSchema)),
  }),
)

export type ArtistRelationsForApi = v.InferOutput<typeof ArtistRelationsForApiSchema>

export const ArtistForApiContractSchema = v.partial(
  v.strictObject({
    additionalNames: v.nullable(v.string()),
    artistLinks: v.nullable(v.array(ArtistForArtistForApiContractSchema)),
    artistLinksReverse: v.nullable(v.array(ArtistForArtistForApiContractSchema)),
    artistType: ArtistTypeSchema,
    baseVoicebank: ArtistContractSchema,
    createDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    defaultName: v.nullable(v.string()),
    defaultNameLanguage: ContentLanguageSelectionSchema,
    deleted: v.boolean(),
    description: v.nullable(v.string()),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    mainPicture: EntryThumbForApiContractSchema,
    mergedTo: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    names: v.nullable(v.array(LocalizedStringContractSchema)),
    pictureMime: v.nullable(v.string()),
    relations: ArtistRelationsForApiSchema,
    releaseDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    status: EntryStatusSchema,
    tags: v.nullable(v.array(TagUsageForApiContractSchema)),
    version: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    webLinks: v.nullable(v.array(WebLinkForApiContractSchema)),
  }),
)

export type ArtistForApiContract = v.InferOutput<typeof ArtistForApiContractSchema>

export const ArtistForApiContractPartialFindResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(ArtistForApiContractSchema)),
    term: v.nullable(v.string()),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ArtistForApiContractPartialFindResult = v.InferOutput<
  typeof ArtistForApiContractPartialFindResultSchema
>

export const ArtistForUserForApiContractSchema = v.partial(
  v.strictObject({
    artist: ArtistForApiContractSchema,
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ArtistForUserForApiContract = v.InferOutput<typeof ArtistForUserForApiContractSchema>

export const ArtistForUserForApiContractPartialFindResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(ArtistForUserForApiContractSchema)),
    term: v.nullable(v.string()),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ArtistForUserForApiContractPartialFindResult = v.InferOutput<
  typeof ArtistForUserForApiContractPartialFindResultSchema
>

export const ArtistOptionalFieldsSchema = v.picklist([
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

export type ArtistOptionalFields = v.InferOutput<typeof ArtistOptionalFieldsSchema>

export const ArtistRelationsFieldsSchema = v.picklist([
  'None',
  'LatestAlbums',
  'LatestEvents',
  'LatestSongs',
  'PopularAlbums',
  'PopularSongs',
  'All',
])

export type ArtistRelationsFields = v.InferOutput<typeof ArtistRelationsFieldsSchema>

export const ArtistSortRuleSchema = v.picklist([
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

export type ArtistSortRule = v.InferOutput<typeof ArtistSortRuleSchema>

export const CommentForApiContractSchema = v.partial(
  v.strictObject({
    author: UserForApiContractSchema,
    authorName: v.nullable(v.string()),
    created: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    entry: EntryForApiContractSchema,
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    message: v.nullable(v.string()),
  }),
)

export type CommentForApiContract = v.InferOutput<typeof CommentForApiContractSchema>

export const CommentForApiContractPartialFindResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(CommentForApiContractSchema)),
    term: v.nullable(v.string()),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type CommentForApiContractPartialFindResult = v.InferOutput<
  typeof CommentForApiContractPartialFindResultSchema
>

export const CommentOptionalFieldsSchema = v.picklist(['None', 'Entry'])

export type CommentOptionalFields = v.InferOutput<typeof CommentOptionalFieldsSchema>

export const CommentSortRuleSchema = v.picklist(['CreateDateDescending', 'CreateDate'])

export type CommentSortRule = v.InferOutput<typeof CommentSortRuleSchema>

export const ContentLanguagePreferenceSchema = v.picklist([
  'Default',
  'Japanese',
  'Romaji',
  'English',
])

export type ContentLanguagePreference = v.InferOutput<typeof ContentLanguagePreferenceSchema>

export const UserReportTypeSchema = v.picklist([
  'MaliciousIP',
  'Spamming',
  'RemovePermissions',
  'Other',
])

export type UserReportType = v.InferOutput<typeof UserReportTypeSchema>

export const CreateReportModelSchema = v.partial(
  v.strictObject({ reason: v.nullable(v.string()), reportType: UserReportTypeSchema }),
)

export type CreateReportModel = v.InferOutput<typeof CreateReportModelSchema>

export const DiscussionFolderContractSchema = v.partial(
  v.strictObject({
    description: v.nullable(v.string()),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    lastTopicAuthor: UserForApiContractSchema,
    lastTopicDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    name: v.nullable(v.string()),
    topicCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type DiscussionFolderContract = v.InferOutput<typeof DiscussionFolderContractSchema>

export const DiscussionFolderOptionalFieldsSchema = v.picklist(['None', 'LastTopic', 'TopicCount'])

export type DiscussionFolderOptionalFields = v.InferOutput<
  typeof DiscussionFolderOptionalFieldsSchema
>

export const DiscussionTopicContractSchema = v.partial(
  v.strictObject({
    author: UserForApiContractSchema,
    commentCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    comments: v.nullable(v.array(CommentForApiContractSchema)),
    content: v.nullable(v.string()),
    created: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    folderId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    lastComment: CommentForApiContractSchema,
    locked: v.boolean(),
    name: v.nullable(v.string()),
  }),
)

export type DiscussionTopicContract = v.InferOutput<typeof DiscussionTopicContractSchema>

export const DiscussionTopicContractPartialFindResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(DiscussionTopicContractSchema)),
    term: v.nullable(v.string()),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type DiscussionTopicContractPartialFindResult = v.InferOutput<
  typeof DiscussionTopicContractPartialFindResultSchema
>

export const DiscussionTopicOptionalFieldsSchema = v.picklist([
  'None',
  'Comments',
  'CommentCount',
  'Content',
  'LastComment',
  'All',
])

export type DiscussionTopicOptionalFields = v.InferOutput<
  typeof DiscussionTopicOptionalFieldsSchema
>

export const DiscussionTopicSortRuleSchema = v.picklist([
  'None',
  'Name',
  'DateCreated',
  'LastCommentDate',
])

export type DiscussionTopicSortRule = v.InferOutput<typeof DiscussionTopicSortRuleSchema>

export const DistanceUnitSchema = v.picklist(['Kilometers', 'Miles'])

export type DistanceUnit = v.InferOutput<typeof DistanceUnitSchema>

export const EnglishTranslatedStringContractSchema = v.partial(
  v.strictObject({ english: v.nullable(v.string()), original: v.nullable(v.string()) }),
)

export type EnglishTranslatedStringContract = v.InferOutput<
  typeof EnglishTranslatedStringContractSchema
>

export const EntryEditDataContractSchema = v.partial(
  v.strictObject({
    time: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    userId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    userName: v.nullable(v.string()),
  }),
)

export type EntryEditDataContract = v.InferOutput<typeof EntryEditDataContractSchema>

export const EntryForApiContractPartialFindResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(EntryForApiContractSchema)),
    term: v.nullable(v.string()),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type EntryForApiContractPartialFindResult = v.InferOutput<
  typeof EntryForApiContractPartialFindResultSchema
>

export const EntryOptionalFieldsSchema = v.picklist([
  'None',
  'AdditionalNames',
  'Description',
  'MainPicture',
  'Names',
  'PVs',
  'Tags',
  'WebLinks',
])

export type EntryOptionalFields = v.InferOutput<typeof EntryOptionalFieldsSchema>

export const EntrySortRuleSchema = v.picklist(['None', 'Name', 'AdditionDate', 'ActivityDate'])

export type EntrySortRule = v.InferOutput<typeof EntrySortRuleSchema>

export const EntryTypesSchema = v.picklist([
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

export type EntryTypes = v.InferOutput<typeof EntryTypesSchema>

export const EventReportTypeSchema = v.picklist([
  'InvalidInfo',
  'Duplicate',
  'Inappropriate',
  'Other',
])

export type EventReportType = v.InferOutput<typeof EventReportTypeSchema>

export const EventSortRuleSchema = v.picklist([
  'None',
  'Name',
  'Date',
  'AdditionDate',
  'SeriesName',
  'VenueName',
])

export type EventSortRule = v.InferOutput<typeof EventSortRuleSchema>

export const LocalizedStringWithIdContractSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    language: ContentLanguageSelectionSchema,
    value: v.nullable(v.string()),
  }),
)

export type LocalizedStringWithIdContract = v.InferOutput<
  typeof LocalizedStringWithIdContractSchema
>

export const LogicalGroupingSchema = v.picklist(['And', 'Or'])

export type LogicalGrouping = v.InferOutput<typeof LogicalGroupingSchema>

export const NameMatchModeSchema = v.picklist(['Auto', 'Partial', 'StartsWith', 'Exact', 'Words'])

export type NameMatchMode = v.InferOutput<typeof NameMatchModeSchema>

export const SongContractSchema = v.partial(
  v.strictObject({
    additionalNames: v.nullable(v.string()),
    artistString: v.nullable(v.string()),
    createDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    deleted: v.boolean(),
    favoritedTimes: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    lengthSeconds: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    nicoId: v.nullable(v.string()),
    publishDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    pvServices: PVServicesSchema,
    ratingScore: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    songType: SongTypeSchema,
    status: EntryStatusSchema,
    thumbUrl: v.nullable(v.string()),
    version: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type SongContract = v.InferOutput<typeof SongContractSchema>

export const PVForSongContractSchema = v.partial(
  v.strictObject({
    author: v.nullable(v.string()),
    createdBy: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    disabled: v.boolean(),
    extendedMetadata: PVExtendedMetadataSchema,
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    length: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    publishDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    pvId: v.nullable(v.string()),
    pvType: PVTypeSchema,
    service: PVServiceSchema,
    song: SongContractSchema,
    thumbUrl: v.nullable(v.string()),
    url: v.nullable(v.string()),
  }),
)

export type PVForSongContract = v.InferOutput<typeof PVForSongContractSchema>

export const PVForSongContractPartialFindResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(PVForSongContractSchema)),
    term: v.nullable(v.string()),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type PVForSongContractPartialFindResult = v.InferOutput<
  typeof PVForSongContractPartialFindResultSchema
>

export const PurchaseStatusesSchema = v.picklist([
  'Nothing',
  'Wishlisted',
  'Ordered',
  'Owned',
  'All',
])

export type PurchaseStatuses = v.InferOutput<typeof PurchaseStatusesSchema>

export const RatedSongForUserForApiContractSchema = v.partial(
  v.strictObject({
    date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    rating: SongVoteRatingSchema,
    song: SongForApiContractSchema,
    user: UserForApiContractSchema,
  }),
)

export type RatedSongForUserForApiContract = v.InferOutput<
  typeof RatedSongForUserForApiContractSchema
>

export const RatedSongForUserForApiContractPartialFindResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(RatedSongForUserForApiContractSchema)),
    term: v.nullable(v.string()),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type RatedSongForUserForApiContractPartialFindResult = v.InferOutput<
  typeof RatedSongForUserForApiContractPartialFindResultSchema
>

export const RatedSongForUserSortRuleSchema = v.picklist([
  'None',
  'Name',
  'AdditionDate',
  'PublishDate',
  'FavoritedTimes',
  'RatingScore',
  'RatingDate',
])

export type RatedSongForUserSortRule = v.InferOutput<typeof RatedSongForUserSortRuleSchema>

export const RelatedSongsContractSchema = v.partial(
  v.strictObject({
    artistMatches: v.nullable(v.array(SongForApiContractSchema)),
    likeMatches: v.nullable(v.array(SongForApiContractSchema)),
    tagMatches: v.nullable(v.array(SongForApiContractSchema)),
  }),
)

export type RelatedSongsContract = v.InferOutput<typeof RelatedSongsContractSchema>

export const ReleaseEventForApiContractPartialFindResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(ReleaseEventForApiContractSchema)),
    term: v.nullable(v.string()),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ReleaseEventForApiContractPartialFindResult = v.InferOutput<
  typeof ReleaseEventForApiContractPartialFindResultSchema
>

export const ReleaseEventOptionalFieldsSchema = v.picklist([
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

export type ReleaseEventOptionalFields = v.InferOutput<typeof ReleaseEventOptionalFieldsSchema>

export const ReleaseEventSeriesForApiContractSchema = v.partial(
  v.strictObject({
    additionalNames: v.nullable(v.string()),
    category: EventCategorySchema,
    description: v.nullable(v.string()),
    events: v.nullable(v.array(ReleaseEventForApiContractSchema)),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    mainPicture: EntryThumbForApiContractSchema,
    name: v.nullable(v.string()),
    names: v.nullable(v.array(LocalizedStringContractSchema)),
    status: EntryStatusSchema,
    urlSlug: v.nullable(v.string()),
    version: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    webLinks: v.nullable(v.array(WebLinkForApiContractSchema)),
  }),
)

export type ReleaseEventSeriesForApiContract = v.InferOutput<
  typeof ReleaseEventSeriesForApiContractSchema
>

export const ReleaseEventSeriesForApiContractPartialFindResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(ReleaseEventSeriesForApiContractSchema)),
    term: v.nullable(v.string()),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ReleaseEventSeriesForApiContractPartialFindResult = v.InferOutput<
  typeof ReleaseEventSeriesForApiContractPartialFindResultSchema
>

export const ReleaseEventSeriesForEditForApiContractSchema = v.partial(
  v.strictObject({
    category: EventCategorySchema,
    defaultNameLanguage: ContentLanguageSelectionSchema,
    deleted: v.boolean(),
    description: v.nullable(v.string()),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    mainPicture: EntryThumbForApiContractSchema,
    name: v.nullable(v.string()),
    names: v.nullable(v.array(LocalizedStringWithIdContractSchema)),
    status: EntryStatusSchema,
    webLinks: v.nullable(v.array(WebLinkForApiContractSchema)),
  }),
)

export type ReleaseEventSeriesForEditForApiContract = v.InferOutput<
  typeof ReleaseEventSeriesForEditForApiContractSchema
>

export const ReleaseEventSeriesOptionalFieldsSchema = v.picklist([
  'None',
  'AdditionalNames',
  'Description',
  'Events',
  'MainPicture',
  'Names',
  'WebLinks',
])

export type ReleaseEventSeriesOptionalFields = v.InferOutput<
  typeof ReleaseEventSeriesOptionalFieldsSchema
>

export const SongForApiContractPartialFindResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(SongForApiContractSchema)),
    term: v.nullable(v.string()),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type SongForApiContractPartialFindResult = v.InferOutput<
  typeof SongForApiContractPartialFindResultSchema
>

export const SongInListEditContractSchema = v.partial(
  v.strictObject({
    notes: v.nullable(v.string()),
    order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    song: SongForApiContractSchema,
    songInListId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type SongInListEditContract = v.InferOutput<typeof SongInListEditContractSchema>

export const SongInListForApiContractSchema = v.partial(
  v.strictObject({
    notes: v.nullable(v.string()),
    order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    song: SongForApiContractSchema,
  }),
)

export type SongInListForApiContract = v.InferOutput<typeof SongInListForApiContractSchema>

export const SongInListForApiContractPartialFindResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(SongInListForApiContractSchema)),
    term: v.nullable(v.string()),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type SongInListForApiContractPartialFindResult = v.InferOutput<
  typeof SongInListForApiContractPartialFindResultSchema
>

export const SongListForApiContractSchema = v.partial(
  v.strictObject({
    author: UserForApiContractSchema,
    deleted: v.boolean(),
    description: v.nullable(v.string()),
    eventDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    events: v.nullable(v.array(ReleaseEventForApiContractSchema)),
    featuredCategory: SongListFeaturedCategorySchema,
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    latestComments: v.nullable(v.array(CommentForApiContractSchema)),
    mainPicture: EntryThumbForApiContractSchema,
    name: v.nullable(v.string()),
    status: EntryStatusSchema,
    tags: v.nullable(v.array(TagUsageForApiContractSchema)),
  }),
)

export type SongListForApiContract = v.InferOutput<typeof SongListForApiContractSchema>

export const SongListForApiContractPartialFindResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(SongListForApiContractSchema)),
    term: v.nullable(v.string()),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type SongListForApiContractPartialFindResult = v.InferOutput<
  typeof SongListForApiContractPartialFindResultSchema
>

export const SongListForEditForApiContractSchema = v.partial(
  v.strictObject({
    deleted: v.boolean(),
    description: v.nullable(v.string()),
    eventDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    featuredCategory: SongListFeaturedCategorySchema,
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    mainPicture: EntryThumbForApiContractSchema,
    name: v.nullable(v.string()),
    songLinks: v.nullable(v.array(SongInListEditContractSchema)),
    status: EntryStatusSchema,
    updateNotes: v.nullable(v.string()),
  }),
)

export type SongListForEditForApiContract = v.InferOutput<
  typeof SongListForEditForApiContractSchema
>

export const SongListOptionalFieldsSchema = v.picklist([
  'None',
  'Description',
  'Events',
  'MainPicture',
  'Tags',
])

export type SongListOptionalFields = v.InferOutput<typeof SongListOptionalFieldsSchema>

export const SongListSortRuleSchema = v.picklist(['None', 'Name', 'Date', 'CreateDate'])

export type SongListSortRule = v.InferOutput<typeof SongListSortRuleSchema>

export const SongOptionalFieldsSchema = v.picklist([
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

export type SongOptionalFields = v.InferOutput<typeof SongOptionalFieldsSchema>

export const SongRatingContractSchema = v.partial(v.strictObject({ rating: SongVoteRatingSchema }))

export type SongRatingContract = v.InferOutput<typeof SongRatingContractSchema>

export const SongSortRuleSchema = v.picklist([
  'None',
  'Name',
  'AdditionDate',
  'PublishDate',
  'FavoritedTimes',
  'RatingScore',
  'TagUsageCount',
  'SongType',
])

export type SongSortRule = v.InferOutput<typeof SongSortRuleSchema>

export const SongVocalistSelectionSchema = v.picklist(['Nothing', 'Vocaloid', 'UTAU', 'Other'])

export type SongVocalistSelection = v.InferOutput<typeof SongVocalistSelectionSchema>

export const SortDirectionSchema = v.picklist(['Ascending', 'Descending'])

export type SortDirection = v.InferOutput<typeof SortDirectionSchema>

export const TagForApiContractSchema = v.partial(
  v.strictObject({
    additionalNames: v.nullable(v.string()),
    aliasedTo: TagBaseContractSchema,
    categoryName: v.nullable(v.string()),
    createDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    defaultNameLanguage: ContentLanguageSelectionSchema,
    description: v.nullable(v.string()),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    mainPicture: EntryThumbForApiContractSchema,
    name: v.nullable(v.string()),
    names: v.nullable(v.array(LocalizedStringWithIdContractSchema)),
    parent: TagBaseContractSchema,
    relatedTags: v.nullable(v.array(TagBaseContractSchema)),
    status: EntryStatusSchema,
    targets: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    translatedDescription: EnglishTranslatedStringContractSchema,
    urlSlug: v.nullable(v.string()),
    usageCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    version: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    webLinks: v.nullable(v.array(WebLinkForApiContractSchema)),
  }),
)

export type TagForApiContract = v.InferOutput<typeof TagForApiContractSchema>

export const TagForApiContractPartialFindResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(TagForApiContractSchema)),
    term: v.nullable(v.string()),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type TagForApiContractPartialFindResult = v.InferOutput<
  typeof TagForApiContractPartialFindResultSchema
>

export const TagOptionalFieldsSchema = v.picklist([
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

export type TagOptionalFields = v.InferOutput<typeof TagOptionalFieldsSchema>

export const TagReportTypeSchema = v.picklist([
  'InvalidInfo',
  'Duplicate',
  'Inappropriate',
  'Other',
])

export type TagReportType = v.InferOutput<typeof TagReportTypeSchema>

export const TagSortRuleSchema = v.picklist(['Nothing', 'Name', 'AdditionDate', 'UsageCount'])

export type TagSortRule = v.InferOutput<typeof TagSortRuleSchema>

export const TagTargetTypesSchema = v.picklist([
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

export type TagTargetTypes = v.InferOutput<typeof TagTargetTypesSchema>

export const TopSongsDateFilterTypeSchema = v.picklist(['CreateDate', 'PublishDate', 'Popularity'])

export type TopSongsDateFilterType = v.InferOutput<typeof TopSongsDateFilterTypeSchema>

export const UserEventRelationshipTypeSchema = v.picklist(['Interested', 'Attending'])

export type UserEventRelationshipType = v.InferOutput<typeof UserEventRelationshipTypeSchema>

export const UserForApiContractPartialFindResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(UserForApiContractSchema)),
    term: v.nullable(v.string()),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type UserForApiContractPartialFindResult = v.InferOutput<
  typeof UserForApiContractPartialFindResultSchema
>

export const UserInboxTypeSchema = v.picklist(['Nothing', 'Received', 'Sent', 'Notifications'])

export type UserInboxType = v.InferOutput<typeof UserInboxTypeSchema>

export const UserMessageContractSchema = v.partial(
  v.strictObject({
    body: v.nullable(v.string()),
    createdFormatted: v.nullable(v.string()),
    highPriority: v.boolean(),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    inbox: UserInboxTypeSchema,
    read: v.boolean(),
    receiver: UserForApiContractSchema,
    sender: UserForApiContractSchema,
    subject: v.nullable(v.string()),
  }),
)

export type UserMessageContract = v.InferOutput<typeof UserMessageContractSchema>

export const UserMessageContractPartialFindResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(UserMessageContractSchema)),
    term: v.nullable(v.string()),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type UserMessageContractPartialFindResult = v.InferOutput<
  typeof UserMessageContractPartialFindResultSchema
>

export const UserOptionalFieldsSchema = v.picklist([
  'None',
  'KnownLanguages',
  'MainPicture',
  'OldUsernames',
])

export type UserOptionalFields = v.InferOutput<typeof UserOptionalFieldsSchema>

export const UserSortRuleSchema = v.picklist(['RegisterDate', 'Name', 'Group'])

export type UserSortRule = v.InferOutput<typeof UserSortRuleSchema>

export const VenueForApiContractPartialFindResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(VenueForApiContractSchema)),
    term: v.nullable(v.string()),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type VenueForApiContractPartialFindResult = v.InferOutput<
  typeof VenueForApiContractPartialFindResultSchema
>

export const VenueOptionalFieldsSchema = v.picklist([
  'None',
  'AdditionalNames',
  'Description',
  'Events',
  'Names',
  'WebLinks',
])

export type VenueOptionalFields = v.InferOutput<typeof VenueOptionalFieldsSchema>

export const VenueReportTypeSchema = v.picklist([
  'InvalidInfo',
  'Duplicate',
  'Inappropriate',
  'Other',
])

export type VenueReportType = v.InferOutput<typeof VenueReportTypeSchema>

export const VenueSortRuleSchema = v.picklist(['None', 'Name', 'Distance'])

export type VenueSortRule = v.InferOutput<typeof VenueSortRuleSchema>

export const getApiActivityEntriesHandler = defineHandler({
  query: v.object({
    before: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    since: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    userId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    editEvent: v.optional(EntryEditEventSchema),
    entryType: v.optional(EntryTypeSchema),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    getTotalCount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    fields: v.optional(ActivityEntryOptionalFieldsSchema),
    entryFields: v.optional(EntryOptionalFieldsSchema),
    lang: v.optional(ContentLanguagePreferenceSchema),
    sortRule: v.optional(ActivityEntrySortRuleSchema),
  }),
  response: ActivityEntryForApiContractPartialFindResultSchema,
})

export const getApiAlbumsHandler = defineHandler({
  query: v.object({
    query: v.optional(v.string(), ''),
    discTypes: v.optional(DiscTypeSchema),
    'tagName[]': v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    'tagId[]': v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    childTags: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    'artistId[]': v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    artistParticipationStatus: v.optional(ArtistAlbumParticipationStatusSchema),
    childVoicebanks: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    includeMembers: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    barcode: v.optional(v.string()),
    status: v.optional(EntryStatusSchema),
    releaseDateAfter: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    releaseDateBefore: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    advancedFilters: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.partial(
            v.strictObject({
              filterType: AdvancedFilterTypeSchema,
              negate: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              param: v.nullable(v.string()),
            }),
          ),
        ),
      ),
    ),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    getTotalCount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort: v.optional(AlbumSortRuleSchema),
    preferAccurateMatches: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    deleted: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    nameMatchMode: v.optional(NameMatchModeSchema),
    fields: v.optional(AlbumOptionalFieldsSchema),
    lang: v.optional(ContentLanguagePreferenceSchema),
  }),
  response: AlbumForApiContractPartialFindResultSchema,
})

export const postApiAlbumsCommentsCommentIdHandler = defineHandler({
  param: v.object({
    commentId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  json: CommentForApiContractSchema,
})

export const deleteApiAlbumsCommentsCommentIdHandler = defineHandler({
  param: v.object({
    commentId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiAlbumsNamesHandler = defineHandler({
  query: v.object({
    query: v.optional(v.string(), ''),
    nameMatchMode: v.optional(NameMatchModeSchema),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
  }),
  response: v.array(v.string()),
})

export const getApiAlbumsNewHandler = defineHandler({
  query: v.partial(
    v.object({
      languagePreference: ContentLanguagePreferenceSchema,
      fields: AlbumOptionalFieldsSchema,
    }),
  ),
  response: v.array(AlbumForApiContractSchema),
})

export const getApiAlbumsTopHandler = defineHandler({
  query: v.partial(
    v.object({
      'ignoreIds[]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
      languagePreference: ContentLanguagePreferenceSchema,
      fields: AlbumOptionalFieldsSchema,
    }),
  ),
  response: v.array(AlbumForApiContractSchema),
})

export const getApiAlbumsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({
      fields: AlbumOptionalFieldsSchema,
      songFields: SongOptionalFieldsSchema,
      lang: ContentLanguagePreferenceSchema,
    }),
  ),
  response: AlbumForApiContractSchema,
})

export const deleteApiAlbumsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({ notes: v.optional(v.string(), '') }),
})

export const getApiAlbumsIdCommentsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: v.array(CommentForApiContractSchema),
})

export const postApiAlbumsIdCommentsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  json: CommentForApiContractSchema,
  response: CommentForApiContractSchema,
})

export const getApiAlbumsIdReviewsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(v.object({ languageCode: v.string() })),
  response: v.array(AlbumReviewContractSchema),
})

export const postApiAlbumsIdReviewsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  json: AlbumReviewContractSchema,
  response: AlbumReviewContractSchema,
})

export const deleteApiAlbumsIdReviewsReviewIdHandler = defineHandler({
  param: v.object({
    reviewId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    id: v.string(),
  }),
})

export const getApiAlbumsIdTracksHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({ fields: SongOptionalFieldsSchema, lang: ContentLanguagePreferenceSchema }),
  ),
  response: v.array(SongInAlbumForApiContractSchema),
})

export const getApiAlbumsIdTracksFieldsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({
      'field[]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      discNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      lang: ContentLanguagePreferenceSchema,
    }),
  ),
  response: v.array(v.record(v.string(), v.string())),
})

export const getApiAlbumsIdUserCollectionsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(v.object({ languagePreference: ContentLanguagePreferenceSchema })),
  response: v.array(AlbumForUserForApiContractSchema),
})

export const getApiArtistsHandler = defineHandler({
  query: v.object({
    query: v.optional(v.string(), ''),
    artistTypes: v.optional(v.string()),
    allowBaseVoicebanks: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    'tagName[]': v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    'tagId[]': v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    childTags: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    followedByUserId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    status: v.optional(EntryStatusSchema),
    advancedFilters: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.partial(
            v.strictObject({
              filterType: AdvancedFilterTypeSchema,
              negate: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              param: v.nullable(v.string()),
            }),
          ),
        ),
      ),
    ),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    getTotalCount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort: v.optional(ArtistSortRuleSchema),
    preferAccurateMatches: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    nameMatchMode: v.optional(NameMatchModeSchema),
    fields: v.optional(ArtistOptionalFieldsSchema),
    lang: v.optional(ContentLanguagePreferenceSchema),
  }),
  response: ArtistForApiContractPartialFindResultSchema,
})

export const postApiArtistsCommentsCommentIdHandler = defineHandler({
  param: v.object({
    commentId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  json: CommentForApiContractSchema,
})

export const deleteApiArtistsCommentsCommentIdHandler = defineHandler({
  param: v.object({
    commentId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiArtistsNamesHandler = defineHandler({
  query: v.object({
    query: v.optional(v.string(), ''),
    nameMatchMode: v.optional(NameMatchModeSchema),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
  }),
  response: v.array(v.string()),
})

export const getApiArtistsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({
      fields: ArtistOptionalFieldsSchema,
      relations: ArtistRelationsFieldsSchema,
      lang: ContentLanguagePreferenceSchema,
    }),
  ),
  response: ArtistForApiContractSchema,
})

export const deleteApiArtistsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({ notes: v.optional(v.string(), '') }),
})

export const getApiArtistsIdCommentsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: v.array(CommentForApiContractSchema),
})

export const postApiArtistsIdCommentsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  json: CommentForApiContractSchema,
  response: CommentForApiContractSchema,
})

export const getApiCommentsHandler = defineHandler({
  query: v.object({
    before: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    since: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    userId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    entryType: v.optional(EntryTypeSchema),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    getTotalCount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    fields: v.optional(CommentOptionalFieldsSchema),
    entryFields: v.optional(EntryOptionalFieldsSchema),
    lang: v.optional(ContentLanguagePreferenceSchema),
    sortRule: v.optional(CommentSortRuleSchema),
  }),
  response: CommentForApiContractPartialFindResultSchema,
})

export const getApiCommentsEntryTypeCommentsHandler = defineHandler({
  param: v.object({ entryType: EntryTypeSchema }),
  query: v.partial(
    v.object({
      entryId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: CommentForApiContractPartialFindResultSchema,
})

export const postApiCommentsEntryTypeCommentsHandler = defineHandler({
  param: v.object({ entryType: EntryTypeSchema }),
  json: CommentForApiContractSchema,
  response: CommentForApiContractSchema,
})

export const postApiCommentsEntryTypeCommentsCommentIdHandler = defineHandler({
  param: v.object({
    entryType: EntryTypeSchema,
    commentId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  json: CommentForApiContractSchema,
})

export const deleteApiCommentsEntryTypeCommentsCommentIdHandler = defineHandler({
  param: v.object({
    entryType: EntryTypeSchema,
    commentId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const postApiDiscussionsCommentsCommentIdHandler = defineHandler({
  param: v.object({
    commentId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  json: CommentForApiContractSchema,
})

export const deleteApiDiscussionsCommentsCommentIdHandler = defineHandler({
  param: v.object({
    commentId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiDiscussionsFoldersHandler = defineHandler({
  query: v.partial(v.object({ fields: DiscussionFolderOptionalFieldsSchema })),
  response: v.array(DiscussionFolderContractSchema),
})

export const postApiDiscussionsFoldersHandler = defineHandler({
  json: DiscussionFolderContractSchema,
  response: DiscussionFolderContractSchema,
})

export const getApiDiscussionsFoldersFolderIdTopicsHandler = defineHandler({
  param: v.object({
    folderId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(v.object({ fields: DiscussionTopicOptionalFieldsSchema })),
  response: v.array(DiscussionTopicContractSchema),
})

export const postApiDiscussionsFoldersFolderIdTopicsHandler = defineHandler({
  param: v.object({
    folderId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  json: DiscussionTopicContractSchema,
  response: DiscussionTopicContractSchema,
})

export const getApiDiscussionsTopicsHandler = defineHandler({
  query: v.object({
    folderId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    getTotalCount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort: v.optional(DiscussionTopicSortRuleSchema),
    fields: v.optional(DiscussionTopicOptionalFieldsSchema),
  }),
  response: DiscussionTopicContractPartialFindResultSchema,
})

export const getApiDiscussionsTopicsTopicIdHandler = defineHandler({
  param: v.object({
    topicId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(v.object({ fields: DiscussionTopicOptionalFieldsSchema })),
  response: DiscussionTopicContractSchema,
})

export const postApiDiscussionsTopicsTopicIdHandler = defineHandler({
  param: v.object({
    topicId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  json: DiscussionTopicContractSchema,
})

export const deleteApiDiscussionsTopicsTopicIdHandler = defineHandler({
  param: v.object({
    topicId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const postApiDiscussionsTopicsTopicIdCommentsHandler = defineHandler({
  param: v.object({
    topicId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  json: CommentForApiContractSchema,
  response: CommentForApiContractSchema,
})

export const getApiEntriesHandler = defineHandler({
  query: v.object({
    query: v.optional(v.string(), ''),
    'tagName[]': v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    'tagId[]': v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    childTags: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    entryTypes: v.optional(EntryTypesSchema),
    status: v.optional(EntryStatusSchema),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    getTotalCount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort: v.optional(EntrySortRuleSchema),
    nameMatchMode: v.optional(NameMatchModeSchema),
    fields: v.optional(EntryOptionalFieldsSchema),
    lang: v.optional(ContentLanguagePreferenceSchema),
  }),
  response: EntryForApiContractPartialFindResultSchema,
})

export const getApiEntriesNamesHandler = defineHandler({
  query: v.object({
    query: v.optional(v.string(), ''),
    nameMatchMode: v.optional(NameMatchModeSchema),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
  }),
  response: v.array(v.string()),
})

export const getApiEntryTypesEntryTypeSubTypeTagHandler = defineHandler({
  param: v.object({ entryType: EntryTypeSchema, subType: v.string() }),
  query: v.partial(v.object({ fields: TagOptionalFieldsSchema })),
  response: TagForApiContractSchema,
})

export const getApiPvsForSongsHandler = defineHandler({
  query: v.object({
    name: v.optional(v.string()),
    author: v.optional(v.string()),
    service: v.optional(PVServiceSchema),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    getTotalCount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    lang: v.optional(ContentLanguagePreferenceSchema),
  }),
  response: PVForSongContractPartialFindResultSchema,
})

export const getApiReleaseEventSeriesHandler = defineHandler({
  query: v.object({
    query: v.optional(v.string(), ''),
    fields: v.optional(ReleaseEventSeriesOptionalFieldsSchema),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    getTotalCount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    nameMatchMode: v.optional(NameMatchModeSchema),
    lang: v.optional(ContentLanguagePreferenceSchema),
  }),
  response: ReleaseEventSeriesForApiContractPartialFindResultSchema,
})

export const getApiReleaseEventSeriesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({
      fields: ReleaseEventSeriesOptionalFieldsSchema,
      lang: ContentLanguagePreferenceSchema,
    }),
  ),
  response: ReleaseEventSeriesForApiContractSchema,
})

export const deleteApiReleaseEventSeriesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    notes: v.optional(v.string(), ''),
    hardDelete: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getApiReleaseEventSeriesIdForEditHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: ReleaseEventSeriesForEditForApiContractSchema,
})

export const getApiReleaseEventsHandler = defineHandler({
  query: v.object({
    query: v.optional(v.string(), ''),
    nameMatchMode: v.optional(NameMatchModeSchema),
    seriesId: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    afterDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    beforeDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    category: v.optional(EventCategorySchema),
    userCollectionId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    'tagId[]': v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    childTags: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    'artistId[]': v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    childVoicebanks: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    includeMembers: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    status: v.optional(EntryStatusSchema),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    getTotalCount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort: v.optional(EventSortRuleSchema),
    fields: v.optional(ReleaseEventOptionalFieldsSchema),
    lang: v.optional(ContentLanguagePreferenceSchema),
    sortDirection: v.optional(SortDirectionSchema),
  }),
  response: ReleaseEventForApiContractPartialFindResultSchema,
})

export const getApiReleaseEventsNamesHandler = defineHandler({
  query: v.object({
    query: v.optional(v.string(), ''),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
  }),
  response: v.array(v.string()),
})

export const getApiReleaseEventsEventIdAlbumsHandler = defineHandler({
  param: v.object({
    eventId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({ fields: AlbumOptionalFieldsSchema, lang: ContentLanguagePreferenceSchema }),
  ),
  response: v.array(AlbumForApiContractSchema),
})

export const getApiReleaseEventsEventIdPublishedSongsHandler = defineHandler({
  param: v.object({
    eventId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({ fields: SongOptionalFieldsSchema, lang: ContentLanguagePreferenceSchema }),
  ),
  response: v.array(SongForApiContractSchema),
})

export const postApiReleaseEventsEventIdReportsHandler = defineHandler({
  param: v.object({
    eventId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({
      reportType: EventReportTypeSchema,
      notes: v.string(),
      versionNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
})

export const getApiReleaseEventsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({ fields: ReleaseEventOptionalFieldsSchema, lang: ContentLanguagePreferenceSchema }),
  ),
  response: ReleaseEventForApiContractSchema,
})

export const deleteApiReleaseEventsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    notes: v.optional(v.string(), ''),
    hardDelete: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getApiResourcesCultureCodeHandler = defineHandler({
  param: v.object({ cultureCode: v.string() }),
  query: v.partial(
    v.object({
      'setNames[]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.record(v.string(), v.record(v.string(), v.string())),
})

export const postApiSongListsHandler = defineHandler({
  json: SongListForEditForApiContractSchema,
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const postApiSongListsCommentsCommentIdHandler = defineHandler({
  param: v.object({
    commentId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  json: CommentForApiContractSchema,
})

export const deleteApiSongListsCommentsCommentIdHandler = defineHandler({
  param: v.object({
    commentId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiSongListsFeaturedHandler = defineHandler({
  query: v.object({
    query: v.optional(v.string(), ''),
    'tagId[]': v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    childTags: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    nameMatchMode: v.optional(NameMatchModeSchema),
    featuredCategory: v.optional(SongListFeaturedCategorySchema),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    getTotalCount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort: v.optional(SongListSortRuleSchema),
    fields: v.optional(SongListOptionalFieldsSchema),
    lang: v.optional(ContentLanguagePreferenceSchema),
  }),
  response: SongListForApiContractPartialFindResultSchema,
})

export const getApiSongListsFeaturedNamesHandler = defineHandler({
  query: v.object({
    query: v.optional(v.string(), ''),
    nameMatchMode: v.optional(NameMatchModeSchema),
    featuredCategory: v.optional(SongListFeaturedCategorySchema),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
  }),
  response: v.array(v.string()),
})

export const deleteApiSongListsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    notes: v.optional(v.string(), ''),
    hardDelete: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getApiSongListsListIdCommentsHandler = defineHandler({
  param: v.object({
    listId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: CommentForApiContractPartialFindResultSchema,
})

export const postApiSongListsListIdCommentsHandler = defineHandler({
  param: v.object({
    listId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  json: CommentForApiContractSchema,
  response: CommentForApiContractSchema,
})

export const getApiSongListsListIdSongsHandler = defineHandler({
  param: v.object({
    listId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    query: v.optional(v.string(), ''),
    songTypes: v.optional(v.string()),
    pvServices: v.optional(PVServicesSchema),
    'tagId[]': v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    'artistId[]': v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    childVoicebanks: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    advancedFilters: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.partial(
            v.strictObject({
              filterType: AdvancedFilterTypeSchema,
              negate: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              param: v.nullable(v.string()),
            }),
          ),
        ),
      ),
    ),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    getTotalCount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort: v.optional(SongSortRuleSchema),
    nameMatchMode: v.optional(NameMatchModeSchema),
    fields: v.optional(SongOptionalFieldsSchema),
    lang: v.optional(ContentLanguagePreferenceSchema),
  }),
  response: SongInListForApiContractPartialFindResultSchema,
})

export const getApiSongsHandler = defineHandler({
  query: v.object({
    query: v.optional(v.string(), ''),
    songTypes: v.optional(v.string()),
    afterDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    beforeDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    'tagName[]': v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    'tagId[]': v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    childTags: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    unifyTypesAndTags: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    'artistId[]': v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    artistParticipationStatus: v.optional(ArtistAlbumParticipationStatusSchema),
    childVoicebanks: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    includeMembers: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    onlyWithPvs: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    pvServices: v.optional(PVServicesSchema),
    since: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    minScore: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    userCollectionId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    releaseEventId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    parentSongId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    status: v.optional(EntryStatusSchema),
    advancedFilters: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.partial(
            v.strictObject({
              filterType: AdvancedFilterTypeSchema,
              negate: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              param: v.nullable(v.string()),
            }),
          ),
        ),
      ),
    ),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    getTotalCount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort: v.optional(SongSortRuleSchema),
    preferAccurateMatches: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    nameMatchMode: v.optional(NameMatchModeSchema),
    fields: v.optional(SongOptionalFieldsSchema),
    lang: v.optional(ContentLanguagePreferenceSchema),
    minMilliBpm: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    maxMilliBpm: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    minLength: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    maxLength: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
  }),
  response: SongForApiContractPartialFindResultSchema,
})

export const getApiSongsByPvHandler = defineHandler({
  query: v.partial(
    v.object({
      pvService: PVServiceSchema,
      pvId: v.string(),
      fields: SongOptionalFieldsSchema,
      lang: ContentLanguagePreferenceSchema,
    }),
  ),
  response: SongForApiContractSchema,
})

export const postApiSongsCommentsCommentIdHandler = defineHandler({
  param: v.object({
    commentId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  json: CommentForApiContractSchema,
})

export const deleteApiSongsCommentsCommentIdHandler = defineHandler({
  param: v.object({
    commentId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiSongsHighlightedHandler = defineHandler({
  query: v.partial(
    v.object({
      languagePreference: ContentLanguagePreferenceSchema,
      fields: SongOptionalFieldsSchema,
    }),
  ),
  response: v.array(SongForApiContractSchema),
})

export const getApiSongsLyricsLyricsIdHandler = defineHandler({
  param: v.object({
    lyricsId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: LyricsForSongContractSchema,
})

export const getApiSongsNamesHandler = defineHandler({
  query: v.object({
    query: v.optional(v.string(), ''),
    nameMatchMode: v.optional(NameMatchModeSchema),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
  }),
  response: v.array(v.string()),
})

export const getApiSongsTopRatedHandler = defineHandler({
  query: v.object({
    durationHours: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    startDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    filterBy: v.optional(TopSongsDateFilterTypeSchema),
    vocalist: v.optional(SongVocalistSelectionSchema),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
    fields: v.optional(SongOptionalFieldsSchema),
    languagePreference: v.optional(ContentLanguagePreferenceSchema),
  }),
  response: v.array(SongForApiContractSchema),
})

export const getApiSongsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({ fields: SongOptionalFieldsSchema, lang: ContentLanguagePreferenceSchema }),
  ),
  response: SongForApiContractSchema,
})

export const deleteApiSongsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({ notes: v.optional(v.string(), '') }),
})

export const getApiSongsIdCommentsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: v.array(CommentForApiContractSchema),
})

export const postApiSongsIdCommentsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  json: CommentForApiContractSchema,
  response: CommentForApiContractSchema,
})

export const getApiSongsIdDerivedHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({ fields: SongOptionalFieldsSchema, lang: ContentLanguagePreferenceSchema }),
  ),
  response: v.array(SongForApiContractSchema),
})

export const getApiSongsIdRatingsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({ userFields: UserOptionalFieldsSchema, lang: ContentLanguagePreferenceSchema }),
  ),
  response: v.array(RatedSongForUserForApiContractSchema),
})

export const postApiSongsIdRatingsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  json: SongRatingContractSchema,
})

export const getApiSongsIdRelatedHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({ fields: SongOptionalFieldsSchema, lang: ContentLanguagePreferenceSchema }),
  ),
  response: RelatedSongsContractSchema,
})

export const getApiTagsHandler = defineHandler({
  query: v.object({
    query: v.optional(v.string(), ''),
    allowChildren: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    categoryName: v.optional(v.string(), ''),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    getTotalCount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    nameMatchMode: v.optional(NameMatchModeSchema),
    sort: v.optional(TagSortRuleSchema),
    preferAccurateMatches: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    fields: v.optional(TagOptionalFieldsSchema),
    lang: v.optional(ContentLanguagePreferenceSchema),
    target: v.optional(TagTargetTypesSchema),
  }),
  response: TagForApiContractPartialFindResultSchema,
})

export const postApiTagsHandler = defineHandler({
  query: v.partial(v.object({ name: v.string() })),
  response: TagBaseContractSchema,
})

export const getApiTagsByNameNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({ fields: TagOptionalFieldsSchema, lang: ContentLanguagePreferenceSchema }),
  ),
  response: TagForApiContractSchema,
})

export const getApiTagsCategoryNamesHandler = defineHandler({
  query: v.object({
    query: v.optional(v.string(), ''),
    nameMatchMode: v.optional(NameMatchModeSchema),
  }),
  response: v.array(v.string()),
})

export const postApiTagsCommentsCommentIdHandler = defineHandler({
  param: v.object({
    commentId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  json: CommentForApiContractSchema,
})

export const deleteApiTagsCommentsCommentIdHandler = defineHandler({
  param: v.object({
    commentId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiTagsNamesHandler = defineHandler({
  query: v.object({
    query: v.optional(v.string(), ''),
    allowAliases: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
  }),
  response: v.array(v.string()),
})

export const getApiTagsTopHandler = defineHandler({
  query: v.object({
    categoryName: v.optional(v.string()),
    entryType: v.optional(EntryTypeSchema),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    lang: v.optional(ContentLanguagePreferenceSchema),
  }),
  response: v.array(TagBaseContractSchema),
})

export const getApiTagsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({ fields: TagOptionalFieldsSchema, lang: ContentLanguagePreferenceSchema }),
  ),
  response: TagForApiContractSchema,
})

export const deleteApiTagsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    notes: v.optional(v.string(), ''),
    hardDelete: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getApiTagsTagIdChildrenHandler = defineHandler({
  param: v.object({
    tagId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({ fields: TagOptionalFieldsSchema, lang: ContentLanguagePreferenceSchema }),
  ),
  response: v.array(TagForApiContractSchema),
})

export const getApiTagsTagIdCommentsHandler = defineHandler({
  param: v.object({
    tagId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: CommentForApiContractPartialFindResultSchema,
})

export const postApiTagsTagIdCommentsHandler = defineHandler({
  param: v.object({
    tagId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  json: CommentForApiContractSchema,
  response: CommentForApiContractSchema,
})

export const postApiTagsTagIdReportsHandler = defineHandler({
  param: v.object({
    tagId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({
      reportType: TagReportTypeSchema,
      notes: v.string(),
      versionNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
})

export const getApiUsersHandler = defineHandler({
  query: v.object({
    query: v.optional(v.string(), ''),
    groups: v.optional(UserGroupIdSchema),
    joinDateAfter: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    joinDateBefore: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    nameMatchMode: v.optional(NameMatchModeSchema),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    getTotalCount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort: v.optional(UserSortRuleSchema),
    includeDisabled: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    onlyVerified: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    knowsLanguage: v.optional(v.string()),
    fields: v.optional(UserOptionalFieldsSchema),
  }),
  response: UserForApiContractPartialFindResultSchema,
})

export const getApiUsersCurrentHandler = defineHandler({
  query: v.partial(v.object({ fields: UserOptionalFieldsSchema })),
  response: UserForApiContractSchema,
})

export const getApiUsersCurrentAlbumCollectionStatusesAlbumIdHandler = defineHandler({
  param: v.object({
    albumId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: AlbumForUserForApiContractSchema,
})

export const postApiUsersCurrentAlbumsAlbumIdHandler = defineHandler({
  param: v.object({
    albumId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({
      collectionStatus: PurchaseStatusSchema,
      mediaType: MediaTypeSchema,
      rating: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.string(),
})

export const getApiUsersCurrentFollowedArtistsArtistIdHandler = defineHandler({
  param: v.object({
    artistId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: ArtistForUserForApiContractSchema,
})

export const postApiUsersCurrentFollowedTagsTagIdHandler = defineHandler({
  param: v.object({
    tagId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const deleteApiUsersCurrentFollowedTagsTagIdHandler = defineHandler({
  param: v.object({
    tagId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiUsersCurrentRatedSongsSongIdHandler = defineHandler({
  param: v.object({
    songId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: SongVoteRatingSchema,
})

export const postApiUsersCurrentRefreshEntryEditHandler = defineHandler({
  query: v.partial(
    v.object({
      entryType: EntryTypeSchema,
      entryId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: EntryEditDataContractSchema,
})

export const postApiUsersCurrentSongTagsSongIdHandler = defineHandler({
  param: v.object({
    songId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiUsersMessagesMessageIdHandler = defineHandler({
  param: v.object({
    messageId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: UserMessageContractSchema,
})

export const getApiUsersNamesHandler = defineHandler({
  query: v.object({
    query: v.optional(v.string(), ''),
    nameMatchMode: v.optional(NameMatchModeSchema),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    includeDisabled: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.array(v.string()),
})

export const postApiUsersProfileCommentsCommentIdHandler = defineHandler({
  param: v.object({
    commentId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  json: CommentForApiContractSchema,
})

export const deleteApiUsersProfileCommentsCommentIdHandler = defineHandler({
  param: v.object({
    commentId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiUsersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(v.object({ fields: UserOptionalFieldsSchema })),
  response: UserForApiContractSchema,
})

export const getApiUsersIdAlbumCollectionStatusesAlbumIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    albumId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: AlbumForUserForApiContractSchema,
})

export const getApiUsersIdAlbumsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    query: v.optional(v.string(), ''),
    tagId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    tag: v.optional(v.string()),
    artistId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    purchaseStatuses: v.optional(PurchaseStatusesSchema),
    releaseEventId: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    albumTypes: v.optional(DiscTypeSchema),
    advancedFilters: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.partial(
            v.strictObject({
              filterType: AdvancedFilterTypeSchema,
              negate: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              param: v.nullable(v.string()),
            }),
          ),
        ),
      ),
    ),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    getTotalCount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort: v.optional(AlbumSortRuleSchema),
    nameMatchMode: v.optional(NameMatchModeSchema),
    fields: v.optional(AlbumOptionalFieldsSchema),
    lang: v.optional(ContentLanguagePreferenceSchema),
    mediaType: v.optional(MediaTypeSchema),
  }),
  response: AlbumForUserForApiContractPartialFindResultSchema,
})

export const getApiUsersIdEventsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(v.object({ relationshipType: UserEventRelationshipTypeSchema })),
  response: v.array(ReleaseEventForApiContractSchema),
})

export const getApiUsersIdFollowedArtistsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    query: v.optional(v.string(), ''),
    'tagId[]': v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    artistType: v.optional(ArtistTypeSchema),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    getTotalCount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort: v.optional(ArtistSortRuleSchema),
    nameMatchMode: v.optional(NameMatchModeSchema),
    fields: v.optional(ArtistOptionalFieldsSchema),
    lang: v.optional(ContentLanguagePreferenceSchema),
  }),
  response: ArtistForUserForApiContractPartialFindResultSchema,
})

export const getApiUsersIdFollowedArtistsArtistIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    artistId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: ArtistForUserForApiContractSchema,
})

export const getApiUsersIdMessagesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    inbox: v.optional(UserInboxTypeSchema),
    unread: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    anotherUserId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    getTotalCount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: UserMessageContractPartialFindResultSchema,
})

export const postApiUsersIdMessagesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  json: UserMessageContractSchema,
  response: UserMessageContractSchema,
})

export const deleteApiUsersIdMessagesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({
      messageId: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    }),
  ),
})

export const getApiUsersIdProfileCommentsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    getTotalCount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: CommentForApiContractPartialFindResultSchema,
})

export const postApiUsersIdProfileCommentsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  json: CommentForApiContractSchema,
  response: CommentForApiContractSchema,
})

export const getApiUsersIdRatedSongsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    query: v.optional(v.string(), ''),
    tagName: v.optional(v.string()),
    'tagId[]': v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    'artistId[]': v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    childVoicebanks: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    artistGrouping: v.optional(LogicalGroupingSchema),
    rating: v.optional(SongVoteRatingSchema),
    songListId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    groupByRating: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    pvServices: v.optional(PVServicesSchema),
    advancedFilters: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.partial(
            v.strictObject({
              filterType: AdvancedFilterTypeSchema,
              negate: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              param: v.nullable(v.string()),
            }),
          ),
        ),
      ),
    ),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    getTotalCount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort: v.optional(RatedSongForUserSortRuleSchema),
    nameMatchMode: v.optional(NameMatchModeSchema),
    fields: v.optional(SongOptionalFieldsSchema),
    lang: v.optional(ContentLanguagePreferenceSchema),
  }),
  response: RatedSongForUserForApiContractPartialFindResultSchema,
})

export const getApiUsersIdRatedSongsSongIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    songId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: SongVoteRatingSchema,
})

export const postApiUsersIdReportsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  json: CreateReportModelSchema,
  response: v.boolean(),
})

export const postApiUsersIdSettingsSettingNameHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    settingName: v.string(),
  }),
  json: v.string(),
})

export const getApiUsersIdSongListsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    query: v.optional(v.string(), ''),
    'tagId[]': v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    childTags: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    nameMatchMode: v.optional(NameMatchModeSchema),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    getTotalCount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort: v.optional(SongListSortRuleSchema),
    fields: v.optional(SongListOptionalFieldsSchema),
  }),
  response: SongListForApiContractPartialFindResultSchema,
})

export const getApiVenuesHandler = defineHandler({
  query: v.object({
    query: v.optional(v.string(), ''),
    fields: v.optional(VenueOptionalFieldsSchema),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    getTotalCount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    nameMatchMode: v.optional(NameMatchModeSchema),
    lang: v.optional(ContentLanguagePreferenceSchema),
    sortRule: v.optional(VenueSortRuleSchema),
    latitude: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    longitude: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    radius: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    distanceUnit: v.optional(DistanceUnitSchema),
  }),
  response: VenueForApiContractPartialFindResultSchema,
})

export const deleteApiVenuesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    notes: v.optional(v.string(), ''),
    hardDelete: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const postApiVenuesIdReportsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({
      reportType: VenueReportTypeSchema,
      notes: v.string(),
      versionNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
})
