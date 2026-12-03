import * as v from 'valibot'

export const UserGroupIdSchema = v.pipe(
  v.picklist(['Nothing', 'Limited', 'Regular', 'Trusted', 'Moderator', 'Admin']),
  v.metadata({ ref: 'UserGroupId' }),
)

export type UserGroupId = v.InferOutput<typeof UserGroupIdSchema>

export const UserLanguageProficiencySchema = v.pipe(
  v.picklist(['Nothing', 'Basics', 'Intermediate', 'Advanced', 'Native']),
  v.metadata({ ref: 'UserLanguageProficiency' }),
)

export type UserLanguageProficiency = v.InferOutput<typeof UserLanguageProficiencySchema>

export const UserKnownLanguageContractSchema = v.pipe(
  v.partial(
    v.strictObject({
      cultureCode: v.nullable(v.string()),
      proficiency: UserLanguageProficiencySchema,
    }),
  ),
  v.metadata({ ref: 'UserKnownLanguageContract' }),
)

export type UserKnownLanguageContract = v.InferOutput<typeof UserKnownLanguageContractSchema>

export const EntryThumbForApiContractSchema = v.pipe(
  v.partial(
    v.strictObject({
      mime: v.nullable(v.string()),
      name: v.nullable(v.string()),
      urlOriginal: v.nullable(v.string()),
      urlSmallThumb: v.nullable(v.string()),
      urlThumb: v.nullable(v.string()),
      urlTinyThumb: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'EntryThumbForApiContract' }),
)

export type EntryThumbForApiContract = v.InferOutput<typeof EntryThumbForApiContractSchema>

export const OldUsernameContractSchema = v.pipe(
  v.partial(
    v.strictObject({
      date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      oldName: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'OldUsernameContract' }),
)

export type OldUsernameContract = v.InferOutput<typeof OldUsernameContractSchema>

export const UserForApiContractSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UserForApiContract' }),
)

export type UserForApiContract = v.InferOutput<typeof UserForApiContractSchema>

export const EntryStatusSchema = v.pipe(
  v.picklist(['Draft', 'Finished', 'Approved', 'Locked']),
  v.metadata({ ref: 'EntryStatus' }),
)

export type EntryStatus = v.InferOutput<typeof EntryStatusSchema>

export const ArchivedObjectVersionForApiContractSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ArchivedObjectVersionForApiContract' }),
)

export type ArchivedObjectVersionForApiContract = v.InferOutput<
  typeof ArchivedObjectVersionForApiContractSchema
>

export const EntryEditEventSchema = v.pipe(
  v.picklist(['Created', 'Updated', 'Deleted', 'Restored']),
  v.metadata({ ref: 'EntryEditEvent' }),
)

export type EntryEditEvent = v.InferOutput<typeof EntryEditEventSchema>

export const ArtistTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'ArtistType' }),
)

export type ArtistType = v.InferOutput<typeof ArtistTypeSchema>

export const ContentLanguageSelectionSchema = v.pipe(
  v.picklist(['Unspecified', 'Japanese', 'Romaji', 'English']),
  v.metadata({ ref: 'ContentLanguageSelection' }),
)

export type ContentLanguageSelection = v.InferOutput<typeof ContentLanguageSelectionSchema>

export const DiscTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'DiscType' }),
)

export type DiscType = v.InferOutput<typeof DiscTypeSchema>

export const EntryTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'EntryType' }),
)

export type EntryType = v.InferOutput<typeof EntryTypeSchema>

export const EventCategorySchema = v.pipe(
  v.picklist([
    'Unspecified',
    'AlbumRelease',
    'Anniversary',
    'Club',
    'Concert',
    'Contest',
    'Convention',
    'Other',
    'Festival',
  ]),
  v.metadata({ ref: 'EventCategory' }),
)

export type EventCategory = v.InferOutput<typeof EventCategorySchema>

export const LocalizedStringContractSchema = v.pipe(
  v.partial(
    v.strictObject({ language: ContentLanguageSelectionSchema, value: v.nullable(v.string()) }),
  ),
  v.metadata({ ref: 'LocalizedStringContract' }),
)

export type LocalizedStringContract = v.InferOutput<typeof LocalizedStringContractSchema>

export const PVExtendedMetadataSchema = v.pipe(
  v.partial(v.strictObject({ json: v.nullable(v.string()) })),
  v.metadata({ ref: 'PVExtendedMetadata' }),
)

export type PVExtendedMetadata = v.InferOutput<typeof PVExtendedMetadataSchema>

export const PVTypeSchema = v.pipe(
  v.picklist(['Original', 'Reprint', 'Other']),
  v.metadata({ ref: 'PVType' }),
)

export type PVType = v.InferOutput<typeof PVTypeSchema>

export const PVServiceSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'PVService' }),
)

export type PVService = v.InferOutput<typeof PVServiceSchema>

export const PVContractSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PVContract' }),
)

export type PVContract = v.InferOutput<typeof PVContractSchema>

export const SongListFeaturedCategorySchema = v.pipe(
  v.picklist(['Nothing', 'Concerts', 'VocaloidRanking', 'Pools', 'Other']),
  v.metadata({ ref: 'SongListFeaturedCategory' }),
)

export type SongListFeaturedCategory = v.InferOutput<typeof SongListFeaturedCategorySchema>

export const SongTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'SongType' }),
)

export type SongType = v.InferOutput<typeof SongTypeSchema>

export const TagBaseContractSchema = v.pipe(
  v.partial(
    v.strictObject({
      additionalNames: v.nullable(v.string()),
      categoryName: v.nullable(v.string()),
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.nullable(v.string()),
      urlSlug: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'TagBaseContract' }),
)

export type TagBaseContract = v.InferOutput<typeof TagBaseContractSchema>

export const TagUsageForApiContractSchema = v.pipe(
  v.partial(
    v.strictObject({
      count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      tag: TagBaseContractSchema,
    }),
  ),
  v.metadata({ ref: 'TagUsageForApiContract' }),
)

export type TagUsageForApiContract = v.InferOutput<typeof TagUsageForApiContractSchema>

export const WebLinkCategorySchema = v.pipe(
  v.picklist(['Official', 'Commercial', 'Reference', 'Other']),
  v.metadata({ ref: 'WebLinkCategory' }),
)

export type WebLinkCategory = v.InferOutput<typeof WebLinkCategorySchema>

export const ArchivedWebLinkContractSchema = v.pipe(
  v.partial(
    v.strictObject({
      category: WebLinkCategorySchema,
      description: v.nullable(v.string()),
      disabled: v.boolean(),
      url: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ArchivedWebLinkContract' }),
)

export type ArchivedWebLinkContract = v.InferOutput<typeof ArchivedWebLinkContractSchema>

export const EntryForApiContractSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'EntryForApiContract' }),
)

export type EntryForApiContract = v.InferOutput<typeof EntryForApiContractSchema>

export const ActivityEntryForApiContractSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ActivityEntryForApiContract' }),
)

export type ActivityEntryForApiContract = v.InferOutput<typeof ActivityEntryForApiContractSchema>

export const ActivityEntryForApiContractPartialFindResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      items: v.nullable(v.array(ActivityEntryForApiContractSchema)),
      term: v.nullable(v.string()),
      totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'ActivityEntryForApiContractPartialFindResult' }),
)

export type ActivityEntryForApiContractPartialFindResult = v.InferOutput<
  typeof ActivityEntryForApiContractPartialFindResultSchema
>

export const ActivityEntryOptionalFieldsSchema = v.pipe(
  v.picklist(['None', 'ArchivedVersion', 'Entry']),
  v.metadata({ ref: 'ActivityEntryOptionalFields' }),
)

export type ActivityEntryOptionalFields = v.InferOutput<typeof ActivityEntryOptionalFieldsSchema>

export const ActivityEntrySortRuleSchema = v.pipe(
  v.picklist(['CreateDateDescending', 'CreateDate']),
  v.metadata({ ref: 'ActivityEntrySortRule' }),
)

export type ActivityEntrySortRule = v.InferOutput<typeof ActivityEntrySortRuleSchema>

export const AdvancedFilterTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'AdvancedFilterType' }),
)

export type AdvancedFilterType = v.InferOutput<typeof AdvancedFilterTypeSchema>

export const AdvancedSearchFilterParamsSchema = v.pipe(
  v.partial(
    v.strictObject({
      filterType: AdvancedFilterTypeSchema,
      negate: v.boolean(),
      param: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'AdvancedSearchFilterParams' }),
)

export type AdvancedSearchFilterParams = v.InferOutput<typeof AdvancedSearchFilterParamsSchema>

export const OptionalDateTimeContractSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'OptionalDateTimeContract' }),
)

export type OptionalDateTimeContract = v.InferOutput<typeof OptionalDateTimeContractSchema>

export const ArtistContractSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ArtistContract' }),
)

export type ArtistContract = v.InferOutput<typeof ArtistContractSchema>

export const ArtistEventRolesSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'ArtistEventRoles' }),
)

export type ArtistEventRoles = v.InferOutput<typeof ArtistEventRolesSchema>

export const ArtistForEventContractSchema = v.pipe(
  v.partial(
    v.strictObject({
      artist: ArtistContractSchema,
      effectiveRoles: ArtistEventRolesSchema,
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.nullable(v.string()),
      roles: ArtistEventRolesSchema,
    }),
  ),
  v.metadata({ ref: 'ArtistForEventContract' }),
)

export type ArtistForEventContract = v.InferOutput<typeof ArtistForEventContractSchema>

export const WebLinkContractSchema = v.pipe(
  v.partial(
    v.strictObject({
      category: WebLinkCategorySchema,
      description: v.nullable(v.string()),
      descriptionOrUrl: v.nullable(v.string()),
      disabled: v.boolean(),
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      url: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'WebLinkContract' }),
)

export type WebLinkContract = v.InferOutput<typeof WebLinkContractSchema>

export const ReleaseEventSeriesContractSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ReleaseEventSeriesContract' }),
)

export type ReleaseEventSeriesContract = v.InferOutput<typeof ReleaseEventSeriesContractSchema>

export const SongListBaseContractSchema = v.pipe(
  v.partial(
    v.strictObject({
      featuredCategory: SongListFeaturedCategorySchema,
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'SongListBaseContract' }),
)

export type SongListBaseContract = v.InferOutput<typeof SongListBaseContractSchema>

export const OptionalGeoPointContractSchema = v.pipe(
  v.partial(
    v.strictObject({
      formatted: v.nullable(v.string()),
      hasValue: v.boolean(),
      latitude: v.nullable(v.number()),
      longitude: v.nullable(v.number()),
    }),
  ),
  v.metadata({ ref: 'OptionalGeoPointContract' }),
)

export type OptionalGeoPointContract = v.InferOutput<typeof OptionalGeoPointContractSchema>

export const VenueContractSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'VenueContract' }),
)

export type VenueContract = v.InferOutput<typeof VenueContractSchema>

export const ReleaseEventContractSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ReleaseEventContract' }),
)

export type ReleaseEventContract = v.InferOutput<typeof ReleaseEventContractSchema>

export const WebLinkForApiContractSchema = v.pipe(
  v.partial(
    v.strictObject({
      category: WebLinkCategorySchema,
      description: v.nullable(v.string()),
      descriptionOrUrl: v.nullable(v.string()),
      disabled: v.boolean(),
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      url: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'WebLinkForApiContract' }),
)

export type WebLinkForApiContract = v.InferOutput<typeof WebLinkForApiContractSchema>

export const VenueForApiContractSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'VenueForApiContract' }),
)

export type VenueForApiContract = v.InferOutput<typeof VenueForApiContractSchema>

export const ReleaseEventForApiContractSchema = v.pipe(
  v.partial(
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
      seriesNumber: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
  ),
  v.metadata({ ref: 'ReleaseEventForApiContract' }),
)

export type ReleaseEventForApiContract = v.InferOutput<typeof ReleaseEventForApiContractSchema>

export const AlbumContractSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AlbumContract' }),
)

export type AlbumContract = v.InferOutput<typeof AlbumContractSchema>

export const DiscMediaTypeSchema = v.pipe(
  v.picklist(['Audio', 'Video']),
  v.metadata({ ref: 'DiscMediaType' }),
)

export type DiscMediaType = v.InferOutput<typeof DiscMediaTypeSchema>

export const AlbumDiscPropertiesContractSchema = v.pipe(
  v.partial(
    v.strictObject({
      discNumber: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      mediaType: DiscMediaTypeSchema,
      name: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'AlbumDiscPropertiesContract' }),
)

export type AlbumDiscPropertiesContract = v.InferOutput<typeof AlbumDiscPropertiesContractSchema>

export const ArtistCategoriesSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'ArtistCategories' }),
)

export type ArtistCategories = v.InferOutput<typeof ArtistCategoriesSchema>

export const ArtistRolesSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'ArtistRoles' }),
)

export type ArtistRoles = v.InferOutput<typeof ArtistRolesSchema>

export const ArtistForAlbumForApiContractSchema = v.pipe(
  v.partial(
    v.strictObject({
      artist: ArtistContractSchema,
      categories: ArtistCategoriesSchema,
      effectiveRoles: ArtistRolesSchema,
      isSupport: v.boolean(),
      name: v.nullable(v.string()),
      roles: ArtistRolesSchema,
    }),
  ),
  v.metadata({ ref: 'ArtistForAlbumForApiContract' }),
)

export type ArtistForAlbumForApiContract = v.InferOutput<typeof ArtistForAlbumForApiContractSchema>

export const AlbumIdentifierContractSchema = v.pipe(
  v.partial(v.strictObject({ value: v.nullable(v.string()) })),
  v.metadata({ ref: 'AlbumIdentifierContract' }),
)

export type AlbumIdentifierContract = v.InferOutput<typeof AlbumIdentifierContractSchema>

export const SongVoteRatingSchema = v.pipe(
  v.picklist(['Nothing', 'Dislike', 'Like', 'Favorite']),
  v.metadata({ ref: 'SongVoteRating' }),
)

export type SongVoteRating = v.InferOutput<typeof SongVoteRatingSchema>

export const ArtistForSongContractSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ArtistForSongContract' }),
)

export type ArtistForSongContract = v.InferOutput<typeof ArtistForSongContractSchema>

export const TranslationTypeSchema = v.pipe(
  v.picklist(['Original', 'Romanized', 'Translation']),
  v.metadata({ ref: 'TranslationType' }),
)

export type TranslationType = v.InferOutput<typeof TranslationTypeSchema>

export const LyricsForSongContractSchema = v.pipe(
  v.strictObject({
    cultureCode: v.optional(v.nullable(v.string()), ''),
    id: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    source: v.optional(v.nullable(v.string()), ''),
    translationType: v.optional(TranslationTypeSchema),
    url: v.optional(v.nullable(v.string()), ''),
    value: v.optional(v.nullable(v.string())),
  }),
  v.metadata({ ref: 'LyricsForSongContract' }),
)

export type LyricsForSongContract = v.InferOutput<typeof LyricsForSongContractSchema>

export const PVServicesSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'PVServices' }),
)

export type PVServices = v.InferOutput<typeof PVServicesSchema>

export const SongForApiContractSchema = v.pipe(
  v.partial(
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
      lengthSeconds: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
  ),
  v.metadata({ ref: 'SongForApiContract' }),
)

export type SongForApiContract = v.InferOutput<typeof SongForApiContractSchema>

export const SongInAlbumForApiContractSchema = v.pipe(
  v.partial(
    v.strictObject({
      discNumber: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.nullable(v.string()),
      rating: SongVoteRatingSchema,
      song: SongForApiContractSchema,
      trackNumber: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'SongInAlbumForApiContract' }),
)

export type SongInAlbumForApiContract = v.InferOutput<typeof SongInAlbumForApiContractSchema>

export const AlbumForApiContractSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AlbumForApiContract' }),
)

export type AlbumForApiContract = v.InferOutput<typeof AlbumForApiContractSchema>

export const AlbumForApiContractPartialFindResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      items: v.nullable(v.array(AlbumForApiContractSchema)),
      term: v.nullable(v.string()),
      totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'AlbumForApiContractPartialFindResult' }),
)

export type AlbumForApiContractPartialFindResult = v.InferOutput<
  typeof AlbumForApiContractPartialFindResultSchema
>

export const MediaTypeSchema = v.pipe(
  v.picklist(['PhysicalDisc', 'DigitalDownload', 'Other']),
  v.metadata({ ref: 'MediaType' }),
)

export type MediaType = v.InferOutput<typeof MediaTypeSchema>

export const PurchaseStatusSchema = v.pipe(
  v.picklist(['Nothing', 'Wishlisted', 'Ordered', 'Owned']),
  v.metadata({ ref: 'PurchaseStatus' }),
)

export type PurchaseStatus = v.InferOutput<typeof PurchaseStatusSchema>

export const AlbumForUserForApiContractSchema = v.pipe(
  v.partial(
    v.strictObject({
      album: AlbumForApiContractSchema,
      mediaType: MediaTypeSchema,
      purchaseStatus: PurchaseStatusSchema,
      rating: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      user: UserForApiContractSchema,
    }),
  ),
  v.metadata({ ref: 'AlbumForUserForApiContract' }),
)

export type AlbumForUserForApiContract = v.InferOutput<typeof AlbumForUserForApiContractSchema>

export const AlbumForUserForApiContractPartialFindResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      items: v.nullable(v.array(AlbumForUserForApiContractSchema)),
      term: v.nullable(v.string()),
      totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'AlbumForUserForApiContractPartialFindResult' }),
)

export type AlbumForUserForApiContractPartialFindResult = v.InferOutput<
  typeof AlbumForUserForApiContractPartialFindResultSchema
>

export const AlbumOptionalFieldsSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'AlbumOptionalFields' }),
)

export type AlbumOptionalFields = v.InferOutput<typeof AlbumOptionalFieldsSchema>

export const AlbumReviewContractSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AlbumReviewContract' }),
)

export type AlbumReviewContract = v.InferOutput<typeof AlbumReviewContractSchema>

export const AlbumSortRuleSchema = v.pipe(
  v.picklist([
    'None',
    'Name',
    'ReleaseDate',
    'ReleaseDateWithNulls',
    'AdditionDate',
    'RatingAverage',
    'RatingTotal',
    'NameThenReleaseDate',
    'CollectionCount',
  ]),
  v.metadata({ ref: 'AlbumSortRule' }),
)

export type AlbumSortRule = v.InferOutput<typeof AlbumSortRuleSchema>

export const ArtistAlbumParticipationStatusSchema = v.pipe(
  v.picklist(['Everything', 'OnlyMainAlbums', 'OnlyCollaborations']),
  v.metadata({ ref: 'ArtistAlbumParticipationStatus' }),
)

export type ArtistAlbumParticipationStatus = v.InferOutput<
  typeof ArtistAlbumParticipationStatusSchema
>

export const ArtistLinkTypeSchema = v.pipe(
  v.picklist(['CharacterDesigner', 'Group', 'Illustrator', 'Manager', 'VoiceProvider']),
  v.metadata({ ref: 'ArtistLinkType' }),
)

export type ArtistLinkType = v.InferOutput<typeof ArtistLinkTypeSchema>

export const ArtistForArtistForApiContractSchema = v.pipe(
  v.partial(v.strictObject({ artist: ArtistContractSchema, linkType: ArtistLinkTypeSchema })),
  v.metadata({ ref: 'ArtistForArtistForApiContract' }),
)

export type ArtistForArtistForApiContract = v.InferOutput<
  typeof ArtistForArtistForApiContractSchema
>

export const ArtistRelationsForApiSchema = v.pipe(
  v.partial(
    v.strictObject({
      latestAlbums: v.nullable(v.array(AlbumForApiContractSchema)),
      latestEvents: v.nullable(v.array(ReleaseEventForApiContractSchema)),
      latestSongs: v.nullable(v.array(SongForApiContractSchema)),
      popularAlbums: v.nullable(v.array(AlbumForApiContractSchema)),
      popularSongs: v.nullable(v.array(SongForApiContractSchema)),
    }),
  ),
  v.metadata({ ref: 'ArtistRelationsForApi' }),
)

export type ArtistRelationsForApi = v.InferOutput<typeof ArtistRelationsForApiSchema>

export const ArtistForApiContractSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ArtistForApiContract' }),
)

export type ArtistForApiContract = v.InferOutput<typeof ArtistForApiContractSchema>

export const ArtistForApiContractPartialFindResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      items: v.nullable(v.array(ArtistForApiContractSchema)),
      term: v.nullable(v.string()),
      totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'ArtistForApiContractPartialFindResult' }),
)

export type ArtistForApiContractPartialFindResult = v.InferOutput<
  typeof ArtistForApiContractPartialFindResultSchema
>

export const ArtistForUserForApiContractSchema = v.pipe(
  v.partial(
    v.strictObject({
      artist: ArtistForApiContractSchema,
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'ArtistForUserForApiContract' }),
)

export type ArtistForUserForApiContract = v.InferOutput<typeof ArtistForUserForApiContractSchema>

export const ArtistForUserForApiContractPartialFindResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      items: v.nullable(v.array(ArtistForUserForApiContractSchema)),
      term: v.nullable(v.string()),
      totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'ArtistForUserForApiContractPartialFindResult' }),
)

export type ArtistForUserForApiContractPartialFindResult = v.InferOutput<
  typeof ArtistForUserForApiContractPartialFindResultSchema
>

export const ArtistOptionalFieldsSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'ArtistOptionalFields' }),
)

export type ArtistOptionalFields = v.InferOutput<typeof ArtistOptionalFieldsSchema>

export const ArtistRelationsFieldsSchema = v.pipe(
  v.picklist([
    'None',
    'LatestAlbums',
    'LatestEvents',
    'LatestSongs',
    'PopularAlbums',
    'PopularSongs',
    'All',
  ]),
  v.metadata({ ref: 'ArtistRelationsFields' }),
)

export type ArtistRelationsFields = v.InferOutput<typeof ArtistRelationsFieldsSchema>

export const ArtistSortRuleSchema = v.pipe(
  v.picklist([
    'None',
    'Name',
    'AdditionDate',
    'AdditionDateAsc',
    'ReleaseDate',
    'SongCount',
    'SongRating',
    'FollowerCount',
    'ArtistType',
  ]),
  v.metadata({ ref: 'ArtistSortRule' }),
)

export type ArtistSortRule = v.InferOutput<typeof ArtistSortRuleSchema>

export const CommentForApiContractSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'CommentForApiContract' }),
)

export type CommentForApiContract = v.InferOutput<typeof CommentForApiContractSchema>

export const CommentForApiContractPartialFindResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      items: v.nullable(v.array(CommentForApiContractSchema)),
      term: v.nullable(v.string()),
      totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'CommentForApiContractPartialFindResult' }),
)

export type CommentForApiContractPartialFindResult = v.InferOutput<
  typeof CommentForApiContractPartialFindResultSchema
>

export const CommentOptionalFieldsSchema = v.pipe(
  v.picklist(['None', 'Entry']),
  v.metadata({ ref: 'CommentOptionalFields' }),
)

export type CommentOptionalFields = v.InferOutput<typeof CommentOptionalFieldsSchema>

export const CommentSortRuleSchema = v.pipe(
  v.picklist(['CreateDateDescending', 'CreateDate']),
  v.metadata({ ref: 'CommentSortRule' }),
)

export type CommentSortRule = v.InferOutput<typeof CommentSortRuleSchema>

export const ContentLanguagePreferenceSchema = v.pipe(
  v.picklist(['Default', 'Japanese', 'Romaji', 'English']),
  v.metadata({ ref: 'ContentLanguagePreference' }),
)

export type ContentLanguagePreference = v.InferOutput<typeof ContentLanguagePreferenceSchema>

export const UserReportTypeSchema = v.pipe(
  v.picklist(['MaliciousIP', 'Spamming', 'RemovePermissions', 'Other']),
  v.metadata({ ref: 'UserReportType' }),
)

export type UserReportType = v.InferOutput<typeof UserReportTypeSchema>

export const CreateReportModelSchema = v.pipe(
  v.partial(v.strictObject({ reason: v.nullable(v.string()), reportType: UserReportTypeSchema })),
  v.metadata({ ref: 'CreateReportModel' }),
)

export type CreateReportModel = v.InferOutput<typeof CreateReportModelSchema>

export const DiscussionFolderContractSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DiscussionFolderContract' }),
)

export type DiscussionFolderContract = v.InferOutput<typeof DiscussionFolderContractSchema>

export const DiscussionFolderOptionalFieldsSchema = v.pipe(
  v.picklist(['None', 'LastTopic', 'TopicCount']),
  v.metadata({ ref: 'DiscussionFolderOptionalFields' }),
)

export type DiscussionFolderOptionalFields = v.InferOutput<
  typeof DiscussionFolderOptionalFieldsSchema
>

export const DiscussionTopicContractSchema = v.pipe(
  v.partial(
    v.strictObject({
      author: UserForApiContractSchema,
      commentCount: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
  ),
  v.metadata({ ref: 'DiscussionTopicContract' }),
)

export type DiscussionTopicContract = v.InferOutput<typeof DiscussionTopicContractSchema>

export const DiscussionTopicContractPartialFindResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      items: v.nullable(v.array(DiscussionTopicContractSchema)),
      term: v.nullable(v.string()),
      totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'DiscussionTopicContractPartialFindResult' }),
)

export type DiscussionTopicContractPartialFindResult = v.InferOutput<
  typeof DiscussionTopicContractPartialFindResultSchema
>

export const DiscussionTopicOptionalFieldsSchema = v.pipe(
  v.picklist(['None', 'Comments', 'CommentCount', 'Content', 'LastComment', 'All']),
  v.metadata({ ref: 'DiscussionTopicOptionalFields' }),
)

export type DiscussionTopicOptionalFields = v.InferOutput<
  typeof DiscussionTopicOptionalFieldsSchema
>

export const DiscussionTopicSortRuleSchema = v.pipe(
  v.picklist(['None', 'Name', 'DateCreated', 'LastCommentDate']),
  v.metadata({ ref: 'DiscussionTopicSortRule' }),
)

export type DiscussionTopicSortRule = v.InferOutput<typeof DiscussionTopicSortRuleSchema>

export const DistanceUnitSchema = v.pipe(
  v.picklist(['Kilometers', 'Miles']),
  v.metadata({ ref: 'DistanceUnit' }),
)

export type DistanceUnit = v.InferOutput<typeof DistanceUnitSchema>

export const EnglishTranslatedStringContractSchema = v.pipe(
  v.partial(v.strictObject({ english: v.nullable(v.string()), original: v.nullable(v.string()) })),
  v.metadata({ ref: 'EnglishTranslatedStringContract' }),
)

export type EnglishTranslatedStringContract = v.InferOutput<
  typeof EnglishTranslatedStringContractSchema
>

export const EntryEditDataContractSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'EntryEditDataContract' }),
)

export type EntryEditDataContract = v.InferOutput<typeof EntryEditDataContractSchema>

export const EntryForApiContractPartialFindResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      items: v.nullable(v.array(EntryForApiContractSchema)),
      term: v.nullable(v.string()),
      totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'EntryForApiContractPartialFindResult' }),
)

export type EntryForApiContractPartialFindResult = v.InferOutput<
  typeof EntryForApiContractPartialFindResultSchema
>

export const EntryOptionalFieldsSchema = v.pipe(
  v.picklist([
    'None',
    'AdditionalNames',
    'Description',
    'MainPicture',
    'Names',
    'PVs',
    'Tags',
    'WebLinks',
  ]),
  v.metadata({ ref: 'EntryOptionalFields' }),
)

export type EntryOptionalFields = v.InferOutput<typeof EntryOptionalFieldsSchema>

export const EntrySortRuleSchema = v.pipe(
  v.picklist(['None', 'Name', 'AdditionDate', 'ActivityDate']),
  v.metadata({ ref: 'EntrySortRule' }),
)

export type EntrySortRule = v.InferOutput<typeof EntrySortRuleSchema>

export const EntryTypesSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'EntryTypes' }),
)

export type EntryTypes = v.InferOutput<typeof EntryTypesSchema>

export const EventReportTypeSchema = v.pipe(
  v.picklist(['InvalidInfo', 'Duplicate', 'Inappropriate', 'Other']),
  v.metadata({ ref: 'EventReportType' }),
)

export type EventReportType = v.InferOutput<typeof EventReportTypeSchema>

export const EventSortRuleSchema = v.pipe(
  v.picklist(['None', 'Name', 'Date', 'AdditionDate', 'SeriesName', 'VenueName']),
  v.metadata({ ref: 'EventSortRule' }),
)

export type EventSortRule = v.InferOutput<typeof EventSortRuleSchema>

export const LocalizedStringWithIdContractSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      language: ContentLanguageSelectionSchema,
      value: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'LocalizedStringWithIdContract' }),
)

export type LocalizedStringWithIdContract = v.InferOutput<
  typeof LocalizedStringWithIdContractSchema
>

export const LogicalGroupingSchema = v.pipe(
  v.picklist(['And', 'Or']),
  v.metadata({ ref: 'LogicalGrouping' }),
)

export type LogicalGrouping = v.InferOutput<typeof LogicalGroupingSchema>

export const NameMatchModeSchema = v.pipe(
  v.picklist(['Auto', 'Partial', 'StartsWith', 'Exact', 'Words']),
  v.metadata({ ref: 'NameMatchMode' }),
)

export type NameMatchMode = v.InferOutput<typeof NameMatchModeSchema>

export const SongContractSchema = v.pipe(
  v.partial(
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
      lengthSeconds: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
  ),
  v.metadata({ ref: 'SongContract' }),
)

export type SongContract = v.InferOutput<typeof SongContractSchema>

export const PVForSongContractSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PVForSongContract' }),
)

export type PVForSongContract = v.InferOutput<typeof PVForSongContractSchema>

export const PVForSongContractPartialFindResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      items: v.nullable(v.array(PVForSongContractSchema)),
      term: v.nullable(v.string()),
      totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'PVForSongContractPartialFindResult' }),
)

export type PVForSongContractPartialFindResult = v.InferOutput<
  typeof PVForSongContractPartialFindResultSchema
>

export const PurchaseStatusesSchema = v.pipe(
  v.picklist(['Nothing', 'Wishlisted', 'Ordered', 'Owned', 'All']),
  v.metadata({ ref: 'PurchaseStatuses' }),
)

export type PurchaseStatuses = v.InferOutput<typeof PurchaseStatusesSchema>

export const RatedSongForUserForApiContractSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'RatedSongForUserForApiContract' }),
)

export type RatedSongForUserForApiContract = v.InferOutput<
  typeof RatedSongForUserForApiContractSchema
>

export const RatedSongForUserForApiContractPartialFindResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      items: v.nullable(v.array(RatedSongForUserForApiContractSchema)),
      term: v.nullable(v.string()),
      totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'RatedSongForUserForApiContractPartialFindResult' }),
)

export type RatedSongForUserForApiContractPartialFindResult = v.InferOutput<
  typeof RatedSongForUserForApiContractPartialFindResultSchema
>

export const RatedSongForUserSortRuleSchema = v.pipe(
  v.picklist([
    'None',
    'Name',
    'AdditionDate',
    'PublishDate',
    'FavoritedTimes',
    'RatingScore',
    'RatingDate',
  ]),
  v.metadata({ ref: 'RatedSongForUserSortRule' }),
)

export type RatedSongForUserSortRule = v.InferOutput<typeof RatedSongForUserSortRuleSchema>

export const RelatedSongsContractSchema = v.pipe(
  v.partial(
    v.strictObject({
      artistMatches: v.nullable(v.array(SongForApiContractSchema)),
      likeMatches: v.nullable(v.array(SongForApiContractSchema)),
      tagMatches: v.nullable(v.array(SongForApiContractSchema)),
    }),
  ),
  v.metadata({ ref: 'RelatedSongsContract' }),
)

export type RelatedSongsContract = v.InferOutput<typeof RelatedSongsContractSchema>

export const ReleaseEventForApiContractPartialFindResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      items: v.nullable(v.array(ReleaseEventForApiContractSchema)),
      term: v.nullable(v.string()),
      totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'ReleaseEventForApiContractPartialFindResult' }),
)

export type ReleaseEventForApiContractPartialFindResult = v.InferOutput<
  typeof ReleaseEventForApiContractPartialFindResultSchema
>

export const ReleaseEventOptionalFieldsSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'ReleaseEventOptionalFields' }),
)

export type ReleaseEventOptionalFields = v.InferOutput<typeof ReleaseEventOptionalFieldsSchema>

export const ReleaseEventSeriesForApiContractSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ReleaseEventSeriesForApiContract' }),
)

export type ReleaseEventSeriesForApiContract = v.InferOutput<
  typeof ReleaseEventSeriesForApiContractSchema
>

export const ReleaseEventSeriesForApiContractPartialFindResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      items: v.nullable(v.array(ReleaseEventSeriesForApiContractSchema)),
      term: v.nullable(v.string()),
      totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'ReleaseEventSeriesForApiContractPartialFindResult' }),
)

export type ReleaseEventSeriesForApiContractPartialFindResult = v.InferOutput<
  typeof ReleaseEventSeriesForApiContractPartialFindResultSchema
>

export const ReleaseEventSeriesForEditForApiContractSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ReleaseEventSeriesForEditForApiContract' }),
)

export type ReleaseEventSeriesForEditForApiContract = v.InferOutput<
  typeof ReleaseEventSeriesForEditForApiContractSchema
>

export const ReleaseEventSeriesOptionalFieldsSchema = v.pipe(
  v.picklist([
    'None',
    'AdditionalNames',
    'Description',
    'Events',
    'MainPicture',
    'Names',
    'WebLinks',
  ]),
  v.metadata({ ref: 'ReleaseEventSeriesOptionalFields' }),
)

export type ReleaseEventSeriesOptionalFields = v.InferOutput<
  typeof ReleaseEventSeriesOptionalFieldsSchema
>

export const SongForApiContractPartialFindResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      items: v.nullable(v.array(SongForApiContractSchema)),
      term: v.nullable(v.string()),
      totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'SongForApiContractPartialFindResult' }),
)

export type SongForApiContractPartialFindResult = v.InferOutput<
  typeof SongForApiContractPartialFindResultSchema
>

export const SongInListEditContractSchema = v.pipe(
  v.partial(
    v.strictObject({
      notes: v.nullable(v.string()),
      order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      song: SongForApiContractSchema,
      songInListId: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'SongInListEditContract' }),
)

export type SongInListEditContract = v.InferOutput<typeof SongInListEditContractSchema>

export const SongInListForApiContractSchema = v.pipe(
  v.partial(
    v.strictObject({
      notes: v.nullable(v.string()),
      order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      song: SongForApiContractSchema,
    }),
  ),
  v.metadata({ ref: 'SongInListForApiContract' }),
)

export type SongInListForApiContract = v.InferOutput<typeof SongInListForApiContractSchema>

export const SongInListForApiContractPartialFindResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      items: v.nullable(v.array(SongInListForApiContractSchema)),
      term: v.nullable(v.string()),
      totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'SongInListForApiContractPartialFindResult' }),
)

export type SongInListForApiContractPartialFindResult = v.InferOutput<
  typeof SongInListForApiContractPartialFindResultSchema
>

export const SongListForApiContractSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SongListForApiContract' }),
)

export type SongListForApiContract = v.InferOutput<typeof SongListForApiContractSchema>

export const SongListForApiContractPartialFindResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      items: v.nullable(v.array(SongListForApiContractSchema)),
      term: v.nullable(v.string()),
      totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'SongListForApiContractPartialFindResult' }),
)

export type SongListForApiContractPartialFindResult = v.InferOutput<
  typeof SongListForApiContractPartialFindResultSchema
>

export const SongListForEditForApiContractSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SongListForEditForApiContract' }),
)

export type SongListForEditForApiContract = v.InferOutput<
  typeof SongListForEditForApiContractSchema
>

export const SongListOptionalFieldsSchema = v.pipe(
  v.picklist(['None', 'Description', 'Events', 'MainPicture', 'Tags']),
  v.metadata({ ref: 'SongListOptionalFields' }),
)

export type SongListOptionalFields = v.InferOutput<typeof SongListOptionalFieldsSchema>

export const SongListSortRuleSchema = v.pipe(
  v.picklist(['None', 'Name', 'Date', 'CreateDate']),
  v.metadata({ ref: 'SongListSortRule' }),
)

export type SongListSortRule = v.InferOutput<typeof SongListSortRuleSchema>

export const SongOptionalFieldsSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'SongOptionalFields' }),
)

export type SongOptionalFields = v.InferOutput<typeof SongOptionalFieldsSchema>

export const SongRatingContractSchema = v.pipe(
  v.partial(v.strictObject({ rating: SongVoteRatingSchema })),
  v.metadata({ ref: 'SongRatingContract' }),
)

export type SongRatingContract = v.InferOutput<typeof SongRatingContractSchema>

export const SongSortRuleSchema = v.pipe(
  v.picklist([
    'None',
    'Name',
    'AdditionDate',
    'PublishDate',
    'FavoritedTimes',
    'RatingScore',
    'TagUsageCount',
    'SongType',
  ]),
  v.metadata({ ref: 'SongSortRule' }),
)

export type SongSortRule = v.InferOutput<typeof SongSortRuleSchema>

export const SongVocalistSelectionSchema = v.pipe(
  v.picklist(['Nothing', 'Vocaloid', 'UTAU', 'Other']),
  v.metadata({ ref: 'SongVocalistSelection' }),
)

export type SongVocalistSelection = v.InferOutput<typeof SongVocalistSelectionSchema>

export const SortDirectionSchema = v.pipe(
  v.picklist(['Ascending', 'Descending']),
  v.metadata({ ref: 'SortDirection' }),
)

export type SortDirection = v.InferOutput<typeof SortDirectionSchema>

export const TagForApiContractSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'TagForApiContract' }),
)

export type TagForApiContract = v.InferOutput<typeof TagForApiContractSchema>

export const TagForApiContractPartialFindResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      items: v.nullable(v.array(TagForApiContractSchema)),
      term: v.nullable(v.string()),
      totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'TagForApiContractPartialFindResult' }),
)

export type TagForApiContractPartialFindResult = v.InferOutput<
  typeof TagForApiContractPartialFindResultSchema
>

export const TagOptionalFieldsSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'TagOptionalFields' }),
)

export type TagOptionalFields = v.InferOutput<typeof TagOptionalFieldsSchema>

export const TagReportTypeSchema = v.pipe(
  v.picklist(['InvalidInfo', 'Duplicate', 'Inappropriate', 'Other']),
  v.metadata({ ref: 'TagReportType' }),
)

export type TagReportType = v.InferOutput<typeof TagReportTypeSchema>

export const TagSortRuleSchema = v.pipe(
  v.picklist(['Nothing', 'Name', 'AdditionDate', 'UsageCount']),
  v.metadata({ ref: 'TagSortRule' }),
)

export type TagSortRule = v.InferOutput<typeof TagSortRuleSchema>

export const TagTargetTypesSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'TagTargetTypes' }),
)

export type TagTargetTypes = v.InferOutput<typeof TagTargetTypesSchema>

export const TopSongsDateFilterTypeSchema = v.pipe(
  v.picklist(['CreateDate', 'PublishDate', 'Popularity']),
  v.metadata({ ref: 'TopSongsDateFilterType' }),
)

export type TopSongsDateFilterType = v.InferOutput<typeof TopSongsDateFilterTypeSchema>

export const UserEventRelationshipTypeSchema = v.pipe(
  v.picklist(['Interested', 'Attending']),
  v.metadata({ ref: 'UserEventRelationshipType' }),
)

export type UserEventRelationshipType = v.InferOutput<typeof UserEventRelationshipTypeSchema>

export const UserForApiContractPartialFindResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      items: v.nullable(v.array(UserForApiContractSchema)),
      term: v.nullable(v.string()),
      totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'UserForApiContractPartialFindResult' }),
)

export type UserForApiContractPartialFindResult = v.InferOutput<
  typeof UserForApiContractPartialFindResultSchema
>

export const UserInboxTypeSchema = v.pipe(
  v.picklist(['Nothing', 'Received', 'Sent', 'Notifications']),
  v.metadata({ ref: 'UserInboxType' }),
)

export type UserInboxType = v.InferOutput<typeof UserInboxTypeSchema>

export const UserMessageContractSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UserMessageContract' }),
)

export type UserMessageContract = v.InferOutput<typeof UserMessageContractSchema>

export const UserMessageContractPartialFindResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      items: v.nullable(v.array(UserMessageContractSchema)),
      term: v.nullable(v.string()),
      totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'UserMessageContractPartialFindResult' }),
)

export type UserMessageContractPartialFindResult = v.InferOutput<
  typeof UserMessageContractPartialFindResultSchema
>

export const UserOptionalFieldsSchema = v.pipe(
  v.picklist(['None', 'KnownLanguages', 'MainPicture', 'OldUsernames']),
  v.metadata({ ref: 'UserOptionalFields' }),
)

export type UserOptionalFields = v.InferOutput<typeof UserOptionalFieldsSchema>

export const UserSortRuleSchema = v.pipe(
  v.picklist(['RegisterDate', 'Name', 'Group']),
  v.metadata({ ref: 'UserSortRule' }),
)

export type UserSortRule = v.InferOutput<typeof UserSortRuleSchema>

export const VenueForApiContractPartialFindResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      items: v.nullable(v.array(VenueForApiContractSchema)),
      term: v.nullable(v.string()),
      totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'VenueForApiContractPartialFindResult' }),
)

export type VenueForApiContractPartialFindResult = v.InferOutput<
  typeof VenueForApiContractPartialFindResultSchema
>

export const VenueOptionalFieldsSchema = v.pipe(
  v.picklist(['None', 'AdditionalNames', 'Description', 'Events', 'Names', 'WebLinks']),
  v.metadata({ ref: 'VenueOptionalFields' }),
)

export type VenueOptionalFields = v.InferOutput<typeof VenueOptionalFieldsSchema>

export const VenueReportTypeSchema = v.pipe(
  v.picklist(['InvalidInfo', 'Duplicate', 'Inappropriate', 'Other']),
  v.metadata({ ref: 'VenueReportType' }),
)

export type VenueReportType = v.InferOutput<typeof VenueReportTypeSchema>

export const VenueSortRuleSchema = v.pipe(
  v.picklist(['None', 'Name', 'Distance']),
  v.metadata({ ref: 'VenueSortRule' }),
)

export type VenueSortRule = v.InferOutput<typeof VenueSortRuleSchema>
