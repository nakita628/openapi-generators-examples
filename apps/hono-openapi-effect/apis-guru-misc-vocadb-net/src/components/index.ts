import { Effect, Schema } from 'effect'

export const UserGroupIdSchema = Schema.Literals([
  'Nothing',
  'Limited',
  'Regular',
  'Trusted',
  'Moderator',
  'Admin',
]).annotate({ identifier: 'UserGroupId' })

export type UserGroupId = Schema.Schema.Type<typeof UserGroupIdSchema>

export const UserLanguageProficiencySchema = Schema.Literals([
  'Nothing',
  'Basics',
  'Intermediate',
  'Advanced',
  'Native',
]).annotate({ identifier: 'UserLanguageProficiency' })

export type UserLanguageProficiency = Schema.Schema.Type<typeof UserLanguageProficiencySchema>

export const UserKnownLanguageContractSchema = Schema.StructWithRest(
  Schema.Struct({
    cultureCode: Schema.optionalKey(Schema.NullOr(Schema.String)),
    proficiency: Schema.optionalKey(UserLanguageProficiencySchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['cultureCode', 'proficiency'].includes(key)),
    ),
  )
  .annotate({ identifier: 'UserKnownLanguageContract' })

export type UserKnownLanguageContract = Schema.Schema.Type<typeof UserKnownLanguageContractSchema>

export const EntryThumbForApiContractSchema = Schema.StructWithRest(
  Schema.Struct({
    mime: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    urlOriginal: Schema.optionalKey(Schema.NullOr(Schema.String)),
    urlSmallThumb: Schema.optionalKey(Schema.NullOr(Schema.String)),
    urlThumb: Schema.optionalKey(Schema.NullOr(Schema.String)),
    urlTinyThumb: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['mime', 'name', 'urlOriginal', 'urlSmallThumb', 'urlThumb', 'urlTinyThumb'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'EntryThumbForApiContract' })

export type EntryThumbForApiContract = Schema.Schema.Type<typeof EntryThumbForApiContractSchema>

export const OldUsernameContractSchema = Schema.StructWithRest(
  Schema.Struct({
    date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    oldName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['date', 'oldName'].includes(key)),
    ),
  )
  .annotate({ identifier: 'OldUsernameContract' })

export type OldUsernameContract = Schema.Schema.Type<typeof OldUsernameContractSchema>

export const UserForApiContractSchema = Schema.StructWithRest(
  Schema.Struct({
    active: Schema.optionalKey(Schema.Boolean),
    groupId: Schema.optionalKey(UserGroupIdSchema),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    knownLanguages: Schema.optionalKey(
      Schema.NullOr(Schema.Array(UserKnownLanguageContractSchema)),
    ),
    mainPicture: Schema.optionalKey(EntryThumbForApiContractSchema),
    memberSince: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    oldUsernames: Schema.optionalKey(Schema.NullOr(Schema.Array(OldUsernameContractSchema))),
    verifiedArtist: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'active',
          'groupId',
          'id',
          'knownLanguages',
          'mainPicture',
          'memberSince',
          'name',
          'oldUsernames',
          'verifiedArtist',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'UserForApiContract' })

export type UserForApiContract = Schema.Schema.Type<typeof UserForApiContractSchema>

export const EntryStatusSchema = Schema.Literals([
  'Draft',
  'Finished',
  'Approved',
  'Locked',
]).annotate({ identifier: 'EntryStatus' })

export type EntryStatus = Schema.Schema.Type<typeof EntryStatusSchema>

export const ArchivedObjectVersionForApiContractSchema = Schema.StructWithRest(
  Schema.Struct({
    agentName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    anythingChanged: Schema.optionalKey(Schema.Boolean),
    author: Schema.optionalKey(UserForApiContractSchema),
    changedFields: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    created: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    hidden: Schema.optionalKey(Schema.Boolean),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    isSnapshot: Schema.optionalKey(Schema.Boolean),
    notes: Schema.optionalKey(Schema.NullOr(Schema.String)),
    reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
    status: Schema.optionalKey(EntryStatusSchema),
    version: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'agentName',
          'anythingChanged',
          'author',
          'changedFields',
          'created',
          'hidden',
          'id',
          'isSnapshot',
          'notes',
          'reason',
          'status',
          'version',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ArchivedObjectVersionForApiContract' })

export type ArchivedObjectVersionForApiContract = Schema.Schema.Type<
  typeof ArchivedObjectVersionForApiContractSchema
>

export const EntryEditEventSchema = Schema.Literals([
  'Created',
  'Updated',
  'Deleted',
  'Restored',
]).annotate({ identifier: 'EntryEditEvent' })

export type EntryEditEvent = Schema.Schema.Type<typeof EntryEditEventSchema>

export const ArtistTypeSchema = Schema.Literals([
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
]).annotate({ identifier: 'ArtistType' })

export type ArtistType = Schema.Schema.Type<typeof ArtistTypeSchema>

export const ContentLanguageSelectionSchema = Schema.Literals([
  'Unspecified',
  'Japanese',
  'Romaji',
  'English',
]).annotate({ identifier: 'ContentLanguageSelection' })

export type ContentLanguageSelection = Schema.Schema.Type<typeof ContentLanguageSelectionSchema>

export const DiscTypeSchema = Schema.Literals([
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
]).annotate({ identifier: 'DiscType' })

export type DiscType = Schema.Schema.Type<typeof DiscTypeSchema>

export const EntryTypeSchema = Schema.Literals([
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
]).annotate({ identifier: 'EntryType' })

export type EntryType = Schema.Schema.Type<typeof EntryTypeSchema>

export const EventCategorySchema = Schema.Literals([
  'Unspecified',
  'AlbumRelease',
  'Anniversary',
  'Club',
  'Concert',
  'Contest',
  'Convention',
  'Other',
  'Festival',
]).annotate({ identifier: 'EventCategory' })

export type EventCategory = Schema.Schema.Type<typeof EventCategorySchema>

export const LocalizedStringContractSchema = Schema.StructWithRest(
  Schema.Struct({
    language: Schema.optionalKey(ContentLanguageSelectionSchema),
    value: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['language', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'LocalizedStringContract' })

export type LocalizedStringContract = Schema.Schema.Type<typeof LocalizedStringContractSchema>

export const PVExtendedMetadataSchema = Schema.StructWithRest(
  Schema.Struct({ json: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['json'].includes(key))))
  .annotate({ identifier: 'PVExtendedMetadata' })

export type PVExtendedMetadata = Schema.Schema.Type<typeof PVExtendedMetadataSchema>

export const PVTypeSchema = Schema.Literals(['Original', 'Reprint', 'Other']).annotate({
  identifier: 'PVType',
})

export type PVType = Schema.Schema.Type<typeof PVTypeSchema>

export const PVServiceSchema = Schema.Literals([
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
]).annotate({ identifier: 'PVService' })

export type PVService = Schema.Schema.Type<typeof PVServiceSchema>

export const PVContractSchema = Schema.StructWithRest(
  Schema.Struct({
    author: Schema.optionalKey(Schema.NullOr(Schema.String)),
    createdBy: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    disabled: Schema.optionalKey(Schema.Boolean),
    extendedMetadata: Schema.optionalKey(PVExtendedMetadataSchema),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    length: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    publishDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    pvId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    pvType: Schema.optionalKey(PVTypeSchema),
    service: Schema.optionalKey(PVServiceSchema),
    thumbUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'author',
          'createdBy',
          'disabled',
          'extendedMetadata',
          'id',
          'length',
          'name',
          'publishDate',
          'pvId',
          'pvType',
          'service',
          'thumbUrl',
          'url',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'PVContract' })

export type PVContract = Schema.Schema.Type<typeof PVContractSchema>

export const SongListFeaturedCategorySchema = Schema.Literals([
  'Nothing',
  'Concerts',
  'VocaloidRanking',
  'Pools',
  'Other',
]).annotate({ identifier: 'SongListFeaturedCategory' })

export type SongListFeaturedCategory = Schema.Schema.Type<typeof SongListFeaturedCategorySchema>

export const SongTypeSchema = Schema.Literals([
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
]).annotate({ identifier: 'SongType' })

export type SongType = Schema.Schema.Type<typeof SongTypeSchema>

export const TagBaseContractSchema = Schema.StructWithRest(
  Schema.Struct({
    additionalNames: Schema.optionalKey(Schema.NullOr(Schema.String)),
    categoryName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    urlSlug: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['additionalNames', 'categoryName', 'id', 'name', 'urlSlug'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'TagBaseContract' })

export type TagBaseContract = Schema.Schema.Type<typeof TagBaseContractSchema>

export const TagUsageForApiContractSchema = Schema.StructWithRest(
  Schema.Struct({
    count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    tag: Schema.optionalKey(TagBaseContractSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['count', 'tag'].includes(key))),
  )
  .annotate({ identifier: 'TagUsageForApiContract' })

export type TagUsageForApiContract = Schema.Schema.Type<typeof TagUsageForApiContractSchema>

export const WebLinkCategorySchema = Schema.Literals([
  'Official',
  'Commercial',
  'Reference',
  'Other',
]).annotate({ identifier: 'WebLinkCategory' })

export type WebLinkCategory = Schema.Schema.Type<typeof WebLinkCategorySchema>

export const ArchivedWebLinkContractSchema = Schema.StructWithRest(
  Schema.Struct({
    category: Schema.optionalKey(WebLinkCategorySchema),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    disabled: Schema.optionalKey(Schema.Boolean),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['category', 'description', 'disabled', 'url'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ArchivedWebLinkContract' })

export type ArchivedWebLinkContract = Schema.Schema.Type<typeof ArchivedWebLinkContractSchema>

export const EntryForApiContractSchema = Schema.StructWithRest(
  Schema.Struct({
    activityDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    additionalNames: Schema.optionalKey(Schema.NullOr(Schema.String)),
    artistString: Schema.optionalKey(Schema.NullOr(Schema.String)),
    artistType: Schema.optionalKey(ArtistTypeSchema),
    createDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    defaultName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    defaultNameLanguage: Schema.optionalKey(ContentLanguageSelectionSchema),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    discType: Schema.optionalKey(DiscTypeSchema),
    entryType: Schema.optionalKey(EntryTypeSchema),
    eventCategory: Schema.optionalKey(EventCategorySchema),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    mainPicture: Schema.optionalKey(EntryThumbForApiContractSchema),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    names: Schema.optionalKey(Schema.NullOr(Schema.Array(LocalizedStringContractSchema))),
    pvs: Schema.optionalKey(Schema.NullOr(Schema.Array(PVContractSchema))),
    releaseEventSeriesName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    songListFeaturedCategory: Schema.optionalKey(SongListFeaturedCategorySchema),
    songType: Schema.optionalKey(SongTypeSchema),
    status: Schema.optionalKey(EntryStatusSchema),
    tagCategoryName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    tags: Schema.optionalKey(Schema.NullOr(Schema.Array(TagUsageForApiContractSchema))),
    urlSlug: Schema.optionalKey(Schema.NullOr(Schema.String)),
    version: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    webLinks: Schema.optionalKey(Schema.NullOr(Schema.Array(ArchivedWebLinkContractSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'activityDate',
          'additionalNames',
          'artistString',
          'artistType',
          'createDate',
          'defaultName',
          'defaultNameLanguage',
          'description',
          'discType',
          'entryType',
          'eventCategory',
          'id',
          'mainPicture',
          'name',
          'names',
          'pvs',
          'releaseEventSeriesName',
          'songListFeaturedCategory',
          'songType',
          'status',
          'tagCategoryName',
          'tags',
          'urlSlug',
          'version',
          'webLinks',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'EntryForApiContract' })

export type EntryForApiContract = Schema.Schema.Type<typeof EntryForApiContractSchema>

export const ActivityEntryForApiContractSchema = Schema.StructWithRest(
  Schema.Struct({
    archivedVersion: Schema.optionalKey(ArchivedObjectVersionForApiContractSchema),
    author: Schema.optionalKey(UserForApiContractSchema),
    createDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    editEvent: Schema.optionalKey(EntryEditEventSchema),
    entry: Schema.optionalKey(EntryForApiContractSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['archivedVersion', 'author', 'createDate', 'editEvent', 'entry'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ActivityEntryForApiContract' })

export type ActivityEntryForApiContract = Schema.Schema.Type<
  typeof ActivityEntryForApiContractSchema
>

export const ActivityEntryForApiContractPartialFindResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(ActivityEntryForApiContractSchema))),
    term: Schema.optionalKey(Schema.NullOr(Schema.String)),
    totalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['items', 'term', 'totalCount'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ActivityEntryForApiContractPartialFindResult' })

export type ActivityEntryForApiContractPartialFindResult = Schema.Schema.Type<
  typeof ActivityEntryForApiContractPartialFindResultSchema
>

export const ActivityEntryOptionalFieldsSchema = Schema.Literals([
  'None',
  'ArchivedVersion',
  'Entry',
]).annotate({ identifier: 'ActivityEntryOptionalFields' })

export type ActivityEntryOptionalFields = Schema.Schema.Type<
  typeof ActivityEntryOptionalFieldsSchema
>

export const ActivityEntrySortRuleSchema = Schema.Literals([
  'CreateDateDescending',
  'CreateDate',
]).annotate({ identifier: 'ActivityEntrySortRule' })

export type ActivityEntrySortRule = Schema.Schema.Type<typeof ActivityEntrySortRuleSchema>

export const AdvancedFilterTypeSchema = Schema.Literals([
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
]).annotate({ identifier: 'AdvancedFilterType' })

export type AdvancedFilterType = Schema.Schema.Type<typeof AdvancedFilterTypeSchema>

export const AdvancedSearchFilterParamsSchema = Schema.StructWithRest(
  Schema.Struct({
    filterType: Schema.optionalKey(AdvancedFilterTypeSchema),
    negate: Schema.optionalKey(Schema.Boolean),
    param: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['filterType', 'negate', 'param'].includes(key)),
    ),
  )
  .annotate({ identifier: 'AdvancedSearchFilterParams' })

export type AdvancedSearchFilterParams = Schema.Schema.Type<typeof AdvancedSearchFilterParamsSchema>

export const OptionalDateTimeContractSchema = Schema.StructWithRest(
  Schema.Struct({
    day: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    formatted: Schema.optionalKey(Schema.NullOr(Schema.String)),
    isEmpty: Schema.optionalKey(Schema.Boolean),
    month: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    year: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['day', 'formatted', 'isEmpty', 'month', 'year'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'OptionalDateTimeContract' })

export type OptionalDateTimeContract = Schema.Schema.Type<typeof OptionalDateTimeContractSchema>

export const ArtistContractSchema = Schema.StructWithRest(
  Schema.Struct({
    additionalNames: Schema.optionalKey(Schema.NullOr(Schema.String)),
    artistType: Schema.optionalKey(ArtistTypeSchema),
    deleted: Schema.optionalKey(Schema.Boolean),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    pictureMime: Schema.optionalKey(Schema.NullOr(Schema.String)),
    releaseDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    status: Schema.optionalKey(EntryStatusSchema),
    version: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'additionalNames',
          'artistType',
          'deleted',
          'id',
          'name',
          'pictureMime',
          'releaseDate',
          'status',
          'version',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ArtistContract' })

export type ArtistContract = Schema.Schema.Type<typeof ArtistContractSchema>

export const ArtistEventRolesSchema = Schema.Literals([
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
]).annotate({ identifier: 'ArtistEventRoles' })

export type ArtistEventRoles = Schema.Schema.Type<typeof ArtistEventRolesSchema>

export const ArtistForEventContractSchema = Schema.StructWithRest(
  Schema.Struct({
    artist: Schema.optionalKey(ArtistContractSchema),
    effectiveRoles: Schema.optionalKey(ArtistEventRolesSchema),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    roles: Schema.optionalKey(ArtistEventRolesSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['artist', 'effectiveRoles', 'id', 'name', 'roles'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ArtistForEventContract' })

export type ArtistForEventContract = Schema.Schema.Type<typeof ArtistForEventContractSchema>

export const WebLinkContractSchema = Schema.StructWithRest(
  Schema.Struct({
    category: Schema.optionalKey(WebLinkCategorySchema),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    descriptionOrUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    disabled: Schema.optionalKey(Schema.Boolean),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['category', 'description', 'descriptionOrUrl', 'disabled', 'id', 'url'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'WebLinkContract' })

export type WebLinkContract = Schema.Schema.Type<typeof WebLinkContractSchema>

export const ReleaseEventSeriesContractSchema = Schema.StructWithRest(
  Schema.Struct({
    additionalNames: Schema.optionalKey(Schema.NullOr(Schema.String)),
    category: Schema.optionalKey(EventCategorySchema),
    deleted: Schema.optionalKey(Schema.Boolean),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    pictureMime: Schema.optionalKey(Schema.NullOr(Schema.String)),
    status: Schema.optionalKey(EntryStatusSchema),
    urlSlug: Schema.optionalKey(Schema.NullOr(Schema.String)),
    version: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    webLinks: Schema.optionalKey(Schema.NullOr(Schema.Array(WebLinkContractSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'additionalNames',
          'category',
          'deleted',
          'description',
          'id',
          'name',
          'pictureMime',
          'status',
          'urlSlug',
          'version',
          'webLinks',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ReleaseEventSeriesContract' })

export type ReleaseEventSeriesContract = Schema.Schema.Type<typeof ReleaseEventSeriesContractSchema>

export const SongListBaseContractSchema = Schema.StructWithRest(
  Schema.Struct({
    featuredCategory: Schema.optionalKey(SongListFeaturedCategorySchema),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['featuredCategory', 'id', 'name'].includes(key)),
    ),
  )
  .annotate({ identifier: 'SongListBaseContract' })

export type SongListBaseContract = Schema.Schema.Type<typeof SongListBaseContractSchema>

export const OptionalGeoPointContractSchema = Schema.StructWithRest(
  Schema.Struct({
    formatted: Schema.optionalKey(Schema.NullOr(Schema.String)),
    hasValue: Schema.optionalKey(Schema.Boolean),
    latitude: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    longitude: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['formatted', 'hasValue', 'latitude', 'longitude'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'OptionalGeoPointContract' })

export type OptionalGeoPointContract = Schema.Schema.Type<typeof OptionalGeoPointContractSchema>

export const VenueContractSchema = Schema.StructWithRest(
  Schema.Struct({
    additionalNames: Schema.optionalKey(Schema.NullOr(Schema.String)),
    address: Schema.optionalKey(Schema.NullOr(Schema.String)),
    addressCountryCode: Schema.optionalKey(Schema.NullOr(Schema.String)),
    coordinates: Schema.optionalKey(OptionalGeoPointContractSchema),
    deleted: Schema.optionalKey(Schema.Boolean),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    status: Schema.optionalKey(EntryStatusSchema),
    version: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    webLinks: Schema.optionalKey(Schema.NullOr(Schema.Array(WebLinkContractSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'additionalNames',
          'address',
          'addressCountryCode',
          'coordinates',
          'deleted',
          'description',
          'id',
          'name',
          'status',
          'version',
          'webLinks',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'VenueContract' })

export type VenueContract = Schema.Schema.Type<typeof VenueContractSchema>

export const ReleaseEventContractSchema = Schema.StructWithRest(
  Schema.Struct({
    additionalNames: Schema.optionalKey(Schema.NullOr(Schema.String)),
    category: Schema.optionalKey(EventCategorySchema),
    customName: Schema.optionalKey(Schema.Boolean),
    date: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    deleted: Schema.optionalKey(Schema.Boolean),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    endDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    hasVenueOrVenueName: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    inheritedCategory: Schema.optionalKey(EventCategorySchema),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    pictureMime: Schema.optionalKey(Schema.NullOr(Schema.String)),
    series: Schema.optionalKey(ReleaseEventSeriesContractSchema),
    songList: Schema.optionalKey(SongListBaseContractSchema),
    status: Schema.optionalKey(EntryStatusSchema),
    urlSlug: Schema.optionalKey(Schema.NullOr(Schema.String)),
    venue: Schema.optionalKey(VenueContractSchema),
    venueName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    version: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'additionalNames',
          'category',
          'customName',
          'date',
          'deleted',
          'description',
          'endDate',
          'hasVenueOrVenueName',
          'id',
          'inheritedCategory',
          'name',
          'pictureMime',
          'series',
          'songList',
          'status',
          'urlSlug',
          'venue',
          'venueName',
          'version',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ReleaseEventContract' })

export type ReleaseEventContract = Schema.Schema.Type<typeof ReleaseEventContractSchema>

export const WebLinkForApiContractSchema = Schema.StructWithRest(
  Schema.Struct({
    category: Schema.optionalKey(WebLinkCategorySchema),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    descriptionOrUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    disabled: Schema.optionalKey(Schema.Boolean),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['category', 'description', 'descriptionOrUrl', 'disabled', 'id', 'url'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'WebLinkForApiContract' })

export type WebLinkForApiContract = Schema.Schema.Type<typeof WebLinkForApiContractSchema>

export const VenueForApiContractSchema = Schema.StructWithRest(
  Schema.Struct({
    additionalNames: Schema.optionalKey(Schema.NullOr(Schema.String)),
    address: Schema.optionalKey(Schema.NullOr(Schema.String)),
    addressCountryCode: Schema.optionalKey(Schema.NullOr(Schema.String)),
    coordinates: Schema.optionalKey(OptionalGeoPointContractSchema),
    deleted: Schema.optionalKey(Schema.Boolean),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    events: Schema.optionalKey(Schema.NullOr(Schema.Array(ReleaseEventContractSchema))),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    names: Schema.optionalKey(Schema.NullOr(Schema.Array(LocalizedStringContractSchema))),
    status: Schema.optionalKey(EntryStatusSchema),
    version: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    webLinks: Schema.optionalKey(Schema.NullOr(Schema.Array(WebLinkForApiContractSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'additionalNames',
          'address',
          'addressCountryCode',
          'coordinates',
          'deleted',
          'description',
          'events',
          'id',
          'name',
          'names',
          'status',
          'version',
          'webLinks',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'VenueForApiContract' })

export type VenueForApiContract = Schema.Schema.Type<typeof VenueForApiContractSchema>

export const ReleaseEventForApiContractSchema = Schema.StructWithRest(
  Schema.Struct({
    additionalNames: Schema.optionalKey(Schema.NullOr(Schema.String)),
    artists: Schema.optionalKey(Schema.NullOr(Schema.Array(ArtistForEventContractSchema))),
    category: Schema.optionalKey(EventCategorySchema),
    date: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    endDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    mainPicture: Schema.optionalKey(EntryThumbForApiContractSchema),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    names: Schema.optionalKey(Schema.NullOr(Schema.Array(LocalizedStringContractSchema))),
    pvs: Schema.optionalKey(Schema.NullOr(Schema.Array(PVContractSchema))),
    series: Schema.optionalKey(ReleaseEventSeriesContractSchema),
    seriesId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    seriesNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    seriesSuffix: Schema.optionalKey(Schema.NullOr(Schema.String)),
    songList: Schema.optionalKey(SongListBaseContractSchema),
    status: Schema.optionalKey(EntryStatusSchema),
    tags: Schema.optionalKey(Schema.NullOr(Schema.Array(TagUsageForApiContractSchema))),
    urlSlug: Schema.optionalKey(Schema.NullOr(Schema.String)),
    venue: Schema.optionalKey(VenueForApiContractSchema),
    venueName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    version: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    webLinks: Schema.optionalKey(Schema.NullOr(Schema.Array(WebLinkForApiContractSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'additionalNames',
          'artists',
          'category',
          'date',
          'description',
          'endDate',
          'id',
          'mainPicture',
          'name',
          'names',
          'pvs',
          'series',
          'seriesId',
          'seriesNumber',
          'seriesSuffix',
          'songList',
          'status',
          'tags',
          'urlSlug',
          'venue',
          'venueName',
          'version',
          'webLinks',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ReleaseEventForApiContract' })

export type ReleaseEventForApiContract = Schema.Schema.Type<typeof ReleaseEventForApiContractSchema>

export const AlbumContractSchema = Schema.StructWithRest(
  Schema.Struct({
    additionalNames: Schema.optionalKey(Schema.NullOr(Schema.String)),
    artistString: Schema.optionalKey(Schema.NullOr(Schema.String)),
    coverPictureMime: Schema.optionalKey(Schema.NullOr(Schema.String)),
    createDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    deleted: Schema.optionalKey(Schema.Boolean),
    discType: Schema.optionalKey(DiscTypeSchema),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ratingAverage: Schema.optionalKey(Schema.Number),
    ratingCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    releaseDate: Schema.optionalKey(OptionalDateTimeContractSchema),
    releaseEvent: Schema.optionalKey(ReleaseEventForApiContractSchema),
    status: Schema.optionalKey(EntryStatusSchema),
    version: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'additionalNames',
          'artistString',
          'coverPictureMime',
          'createDate',
          'deleted',
          'discType',
          'id',
          'name',
          'ratingAverage',
          'ratingCount',
          'releaseDate',
          'releaseEvent',
          'status',
          'version',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AlbumContract' })

export type AlbumContract = Schema.Schema.Type<typeof AlbumContractSchema>

export const DiscMediaTypeSchema = Schema.Literals(['Audio', 'Video']).annotate({
  identifier: 'DiscMediaType',
})

export type DiscMediaType = Schema.Schema.Type<typeof DiscMediaTypeSchema>

export const AlbumDiscPropertiesContractSchema = Schema.StructWithRest(
  Schema.Struct({
    discNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    mediaType: Schema.optionalKey(DiscMediaTypeSchema),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['discNumber', 'id', 'mediaType', 'name'].includes(key)),
    ),
  )
  .annotate({ identifier: 'AlbumDiscPropertiesContract' })

export type AlbumDiscPropertiesContract = Schema.Schema.Type<
  typeof AlbumDiscPropertiesContractSchema
>

export const ArtistCategoriesSchema = Schema.Literals([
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
]).annotate({ identifier: 'ArtistCategories' })

export type ArtistCategories = Schema.Schema.Type<typeof ArtistCategoriesSchema>

export const ArtistRolesSchema = Schema.Literals([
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
]).annotate({ identifier: 'ArtistRoles' })

export type ArtistRoles = Schema.Schema.Type<typeof ArtistRolesSchema>

export const ArtistForAlbumForApiContractSchema = Schema.StructWithRest(
  Schema.Struct({
    artist: Schema.optionalKey(ArtistContractSchema),
    categories: Schema.optionalKey(ArtistCategoriesSchema),
    effectiveRoles: Schema.optionalKey(ArtistRolesSchema),
    isSupport: Schema.optionalKey(Schema.Boolean),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    roles: Schema.optionalKey(ArtistRolesSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['artist', 'categories', 'effectiveRoles', 'isSupport', 'name', 'roles'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ArtistForAlbumForApiContract' })

export type ArtistForAlbumForApiContract = Schema.Schema.Type<
  typeof ArtistForAlbumForApiContractSchema
>

export const AlbumIdentifierContractSchema = Schema.StructWithRest(
  Schema.Struct({ value: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['value'].includes(key))))
  .annotate({ identifier: 'AlbumIdentifierContract' })

export type AlbumIdentifierContract = Schema.Schema.Type<typeof AlbumIdentifierContractSchema>

export const SongVoteRatingSchema = Schema.Literals([
  'Nothing',
  'Dislike',
  'Like',
  'Favorite',
]).annotate({ identifier: 'SongVoteRating' })

export type SongVoteRating = Schema.Schema.Type<typeof SongVoteRatingSchema>

export const ArtistForSongContractSchema = Schema.StructWithRest(
  Schema.Struct({
    artist: Schema.optionalKey(ArtistContractSchema),
    categories: Schema.optionalKey(ArtistCategoriesSchema),
    effectiveRoles: Schema.optionalKey(ArtistRolesSchema),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    isCustomName: Schema.optionalKey(Schema.Boolean),
    isSupport: Schema.optionalKey(Schema.Boolean),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    roles: Schema.optionalKey(ArtistRolesSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'artist',
          'categories',
          'effectiveRoles',
          'id',
          'isCustomName',
          'isSupport',
          'name',
          'roles',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ArtistForSongContract' })

export type ArtistForSongContract = Schema.Schema.Type<typeof ArtistForSongContractSchema>

export const TranslationTypeSchema = Schema.Literals([
  'Original',
  'Romanized',
  'Translation',
]).annotate({ identifier: 'TranslationType' })

export type TranslationType = Schema.Schema.Type<typeof TranslationTypeSchema>

export const LyricsForSongContractSchema = Schema.StructWithRest(
  Schema.Struct({
    cultureCode: Schema.NullOr(Schema.String).pipe(Schema.withDecodingDefault(Effect.succeed(''))),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    source: Schema.NullOr(Schema.String).pipe(Schema.withDecodingDefault(Effect.succeed(''))),
    translationType: Schema.optionalKey(TranslationTypeSchema),
    url: Schema.NullOr(Schema.String).pipe(Schema.withDecodingDefault(Effect.succeed(''))),
    value: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['cultureCode', 'id', 'source', 'translationType', 'url', 'value'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'LyricsForSongContract' })

export type LyricsForSongContract = Schema.Schema.Type<typeof LyricsForSongContractSchema>

export const PVServicesSchema = Schema.Literals([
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
]).annotate({ identifier: 'PVServices' })

export type PVServices = Schema.Schema.Type<typeof PVServicesSchema>

export const SongForApiContractSchema = Schema.StructWithRest(
  Schema.Struct({
    additionalNames: Schema.optionalKey(Schema.NullOr(Schema.String)),
    albums: Schema.optionalKey(Schema.NullOr(Schema.Array(AlbumContractSchema))),
    artistString: Schema.optionalKey(Schema.NullOr(Schema.String)),
    artists: Schema.optionalKey(Schema.NullOr(Schema.Array(ArtistForSongContractSchema))),
    createDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    defaultName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    defaultNameLanguage: Schema.optionalKey(ContentLanguageSelectionSchema),
    deleted: Schema.optionalKey(Schema.Boolean),
    favoritedTimes: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    lengthSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    lyrics: Schema.optionalKey(Schema.NullOr(Schema.Array(LyricsForSongContractSchema))),
    mainPicture: Schema.optionalKey(EntryThumbForApiContractSchema),
    maxMilliBpm: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    mergedTo: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    minMilliBpm: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    names: Schema.optionalKey(Schema.NullOr(Schema.Array(LocalizedStringContractSchema))),
    originalVersionId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    publishDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    pvServices: Schema.optionalKey(PVServicesSchema),
    pvs: Schema.optionalKey(Schema.NullOr(Schema.Array(PVContractSchema))),
    ratingScore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    releaseEvent: Schema.optionalKey(ReleaseEventForApiContractSchema),
    songType: Schema.optionalKey(SongTypeSchema),
    status: Schema.optionalKey(EntryStatusSchema),
    tags: Schema.optionalKey(Schema.NullOr(Schema.Array(TagUsageForApiContractSchema))),
    thumbUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    version: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    webLinks: Schema.optionalKey(Schema.NullOr(Schema.Array(WebLinkForApiContractSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'additionalNames',
          'albums',
          'artistString',
          'artists',
          'createDate',
          'defaultName',
          'defaultNameLanguage',
          'deleted',
          'favoritedTimes',
          'id',
          'lengthSeconds',
          'lyrics',
          'mainPicture',
          'maxMilliBpm',
          'mergedTo',
          'minMilliBpm',
          'name',
          'names',
          'originalVersionId',
          'publishDate',
          'pvServices',
          'pvs',
          'ratingScore',
          'releaseEvent',
          'songType',
          'status',
          'tags',
          'thumbUrl',
          'version',
          'webLinks',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'SongForApiContract' })

export type SongForApiContract = Schema.Schema.Type<typeof SongForApiContractSchema>

export const SongInAlbumForApiContractSchema = Schema.StructWithRest(
  Schema.Struct({
    discNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    rating: Schema.optionalKey(SongVoteRatingSchema),
    song: Schema.optionalKey(SongForApiContractSchema),
    trackNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['discNumber', 'id', 'name', 'rating', 'song', 'trackNumber'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'SongInAlbumForApiContract' })

export type SongInAlbumForApiContract = Schema.Schema.Type<typeof SongInAlbumForApiContractSchema>

export const AlbumForApiContractSchema = Schema.StructWithRest(
  Schema.Struct({
    additionalNames: Schema.optionalKey(Schema.NullOr(Schema.String)),
    artistString: Schema.optionalKey(Schema.NullOr(Schema.String)),
    artists: Schema.optionalKey(Schema.NullOr(Schema.Array(ArtistForAlbumForApiContractSchema))),
    barcode: Schema.optionalKey(Schema.NullOr(Schema.String)),
    catalogNumber: Schema.optionalKey(Schema.NullOr(Schema.String)),
    createDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    defaultName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    defaultNameLanguage: Schema.optionalKey(ContentLanguageSelectionSchema),
    deleted: Schema.optionalKey(Schema.Boolean),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    discType: Schema.optionalKey(DiscTypeSchema),
    discs: Schema.optionalKey(Schema.NullOr(Schema.Array(AlbumDiscPropertiesContractSchema))),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    identifiers: Schema.optionalKey(Schema.NullOr(Schema.Array(AlbumIdentifierContractSchema))),
    mainPicture: Schema.optionalKey(EntryThumbForApiContractSchema),
    mergedTo: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    names: Schema.optionalKey(Schema.NullOr(Schema.Array(LocalizedStringContractSchema))),
    pvs: Schema.optionalKey(Schema.NullOr(Schema.Array(PVContractSchema))),
    ratingAverage: Schema.optionalKey(Schema.Number),
    ratingCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    releaseDate: Schema.optionalKey(OptionalDateTimeContractSchema),
    releaseEvent: Schema.optionalKey(ReleaseEventForApiContractSchema),
    status: Schema.optionalKey(EntryStatusSchema),
    tags: Schema.optionalKey(Schema.NullOr(Schema.Array(TagUsageForApiContractSchema))),
    tracks: Schema.optionalKey(Schema.NullOr(Schema.Array(SongInAlbumForApiContractSchema))),
    version: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    webLinks: Schema.optionalKey(Schema.NullOr(Schema.Array(WebLinkForApiContractSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'additionalNames',
          'artistString',
          'artists',
          'barcode',
          'catalogNumber',
          'createDate',
          'defaultName',
          'defaultNameLanguage',
          'deleted',
          'description',
          'discType',
          'discs',
          'id',
          'identifiers',
          'mainPicture',
          'mergedTo',
          'name',
          'names',
          'pvs',
          'ratingAverage',
          'ratingCount',
          'releaseDate',
          'releaseEvent',
          'status',
          'tags',
          'tracks',
          'version',
          'webLinks',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AlbumForApiContract' })

export type AlbumForApiContract = Schema.Schema.Type<typeof AlbumForApiContractSchema>

export const AlbumForApiContractPartialFindResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(AlbumForApiContractSchema))),
    term: Schema.optionalKey(Schema.NullOr(Schema.String)),
    totalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['items', 'term', 'totalCount'].includes(key)),
    ),
  )
  .annotate({ identifier: 'AlbumForApiContractPartialFindResult' })

export type AlbumForApiContractPartialFindResult = Schema.Schema.Type<
  typeof AlbumForApiContractPartialFindResultSchema
>

export const MediaTypeSchema = Schema.Literals([
  'PhysicalDisc',
  'DigitalDownload',
  'Other',
]).annotate({ identifier: 'MediaType' })

export type MediaType = Schema.Schema.Type<typeof MediaTypeSchema>

export const PurchaseStatusSchema = Schema.Literals([
  'Nothing',
  'Wishlisted',
  'Ordered',
  'Owned',
]).annotate({ identifier: 'PurchaseStatus' })

export type PurchaseStatus = Schema.Schema.Type<typeof PurchaseStatusSchema>

export const AlbumForUserForApiContractSchema = Schema.StructWithRest(
  Schema.Struct({
    album: Schema.optionalKey(AlbumForApiContractSchema),
    mediaType: Schema.optionalKey(MediaTypeSchema),
    purchaseStatus: Schema.optionalKey(PurchaseStatusSchema),
    rating: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    user: Schema.optionalKey(UserForApiContractSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['album', 'mediaType', 'purchaseStatus', 'rating', 'user'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AlbumForUserForApiContract' })

export type AlbumForUserForApiContract = Schema.Schema.Type<typeof AlbumForUserForApiContractSchema>

export const AlbumForUserForApiContractPartialFindResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(AlbumForUserForApiContractSchema))),
    term: Schema.optionalKey(Schema.NullOr(Schema.String)),
    totalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['items', 'term', 'totalCount'].includes(key)),
    ),
  )
  .annotate({ identifier: 'AlbumForUserForApiContractPartialFindResult' })

export type AlbumForUserForApiContractPartialFindResult = Schema.Schema.Type<
  typeof AlbumForUserForApiContractPartialFindResultSchema
>

export const AlbumOptionalFieldsSchema = Schema.Literals([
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
]).annotate({ identifier: 'AlbumOptionalFields' })

export type AlbumOptionalFields = Schema.Schema.Type<typeof AlbumOptionalFieldsSchema>

export const AlbumReviewContractSchema = Schema.StructWithRest(
  Schema.Struct({
    albumId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    languageCode: Schema.optionalKey(Schema.NullOr(Schema.String)),
    text: Schema.optionalKey(Schema.NullOr(Schema.String)),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    user: Schema.optionalKey(UserForApiContractSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['albumId', 'date', 'id', 'languageCode', 'text', 'title', 'user'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AlbumReviewContract' })

export type AlbumReviewContract = Schema.Schema.Type<typeof AlbumReviewContractSchema>

export const AlbumSortRuleSchema = Schema.Literals([
  'None',
  'Name',
  'ReleaseDate',
  'ReleaseDateWithNulls',
  'AdditionDate',
  'RatingAverage',
  'RatingTotal',
  'NameThenReleaseDate',
  'CollectionCount',
]).annotate({ identifier: 'AlbumSortRule' })

export type AlbumSortRule = Schema.Schema.Type<typeof AlbumSortRuleSchema>

export const ArtistAlbumParticipationStatusSchema = Schema.Literals([
  'Everything',
  'OnlyMainAlbums',
  'OnlyCollaborations',
]).annotate({ identifier: 'ArtistAlbumParticipationStatus' })

export type ArtistAlbumParticipationStatus = Schema.Schema.Type<
  typeof ArtistAlbumParticipationStatusSchema
>

export const ArtistLinkTypeSchema = Schema.Literals([
  'CharacterDesigner',
  'Group',
  'Illustrator',
  'Manager',
  'VoiceProvider',
]).annotate({ identifier: 'ArtistLinkType' })

export type ArtistLinkType = Schema.Schema.Type<typeof ArtistLinkTypeSchema>

export const ArtistForArtistForApiContractSchema = Schema.StructWithRest(
  Schema.Struct({
    artist: Schema.optionalKey(ArtistContractSchema),
    linkType: Schema.optionalKey(ArtistLinkTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['artist', 'linkType'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ArtistForArtistForApiContract' })

export type ArtistForArtistForApiContract = Schema.Schema.Type<
  typeof ArtistForArtistForApiContractSchema
>

export const ArtistRelationsForApiSchema = Schema.StructWithRest(
  Schema.Struct({
    latestAlbums: Schema.optionalKey(Schema.NullOr(Schema.Array(AlbumForApiContractSchema))),
    latestEvents: Schema.optionalKey(Schema.NullOr(Schema.Array(ReleaseEventForApiContractSchema))),
    latestSongs: Schema.optionalKey(Schema.NullOr(Schema.Array(SongForApiContractSchema))),
    popularAlbums: Schema.optionalKey(Schema.NullOr(Schema.Array(AlbumForApiContractSchema))),
    popularSongs: Schema.optionalKey(Schema.NullOr(Schema.Array(SongForApiContractSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['latestAlbums', 'latestEvents', 'latestSongs', 'popularAlbums', 'popularSongs'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ identifier: 'ArtistRelationsForApi' })

export type ArtistRelationsForApi = Schema.Schema.Type<typeof ArtistRelationsForApiSchema>

export const ArtistForApiContractSchema = Schema.StructWithRest(
  Schema.Struct({
    additionalNames: Schema.optionalKey(Schema.NullOr(Schema.String)),
    artistLinks: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ArtistForArtistForApiContractSchema)),
    ),
    artistLinksReverse: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ArtistForArtistForApiContractSchema)),
    ),
    artistType: Schema.optionalKey(ArtistTypeSchema),
    baseVoicebank: Schema.optionalKey(ArtistContractSchema),
    createDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    defaultName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    defaultNameLanguage: Schema.optionalKey(ContentLanguageSelectionSchema),
    deleted: Schema.optionalKey(Schema.Boolean),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    mainPicture: Schema.optionalKey(EntryThumbForApiContractSchema),
    mergedTo: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    names: Schema.optionalKey(Schema.NullOr(Schema.Array(LocalizedStringContractSchema))),
    pictureMime: Schema.optionalKey(Schema.NullOr(Schema.String)),
    relations: Schema.optionalKey(ArtistRelationsForApiSchema),
    releaseDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    status: Schema.optionalKey(EntryStatusSchema),
    tags: Schema.optionalKey(Schema.NullOr(Schema.Array(TagUsageForApiContractSchema))),
    version: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    webLinks: Schema.optionalKey(Schema.NullOr(Schema.Array(WebLinkForApiContractSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'additionalNames',
          'artistLinks',
          'artistLinksReverse',
          'artistType',
          'baseVoicebank',
          'createDate',
          'defaultName',
          'defaultNameLanguage',
          'deleted',
          'description',
          'id',
          'mainPicture',
          'mergedTo',
          'name',
          'names',
          'pictureMime',
          'relations',
          'releaseDate',
          'status',
          'tags',
          'version',
          'webLinks',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ArtistForApiContract' })

export type ArtistForApiContract = Schema.Schema.Type<typeof ArtistForApiContractSchema>

export const ArtistForApiContractPartialFindResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(ArtistForApiContractSchema))),
    term: Schema.optionalKey(Schema.NullOr(Schema.String)),
    totalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['items', 'term', 'totalCount'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ArtistForApiContractPartialFindResult' })

export type ArtistForApiContractPartialFindResult = Schema.Schema.Type<
  typeof ArtistForApiContractPartialFindResultSchema
>

export const ArtistForUserForApiContractSchema = Schema.StructWithRest(
  Schema.Struct({
    artist: Schema.optionalKey(ArtistForApiContractSchema),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['artist', 'id'].includes(key))),
  )
  .annotate({ identifier: 'ArtistForUserForApiContract' })

export type ArtistForUserForApiContract = Schema.Schema.Type<
  typeof ArtistForUserForApiContractSchema
>

export const ArtistForUserForApiContractPartialFindResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(ArtistForUserForApiContractSchema))),
    term: Schema.optionalKey(Schema.NullOr(Schema.String)),
    totalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['items', 'term', 'totalCount'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ArtistForUserForApiContractPartialFindResult' })

export type ArtistForUserForApiContractPartialFindResult = Schema.Schema.Type<
  typeof ArtistForUserForApiContractPartialFindResultSchema
>

export const ArtistOptionalFieldsSchema = Schema.Literals([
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
]).annotate({ identifier: 'ArtistOptionalFields' })

export type ArtistOptionalFields = Schema.Schema.Type<typeof ArtistOptionalFieldsSchema>

export const ArtistRelationsFieldsSchema = Schema.Literals([
  'None',
  'LatestAlbums',
  'LatestEvents',
  'LatestSongs',
  'PopularAlbums',
  'PopularSongs',
  'All',
]).annotate({ identifier: 'ArtistRelationsFields' })

export type ArtistRelationsFields = Schema.Schema.Type<typeof ArtistRelationsFieldsSchema>

export const ArtistSortRuleSchema = Schema.Literals([
  'None',
  'Name',
  'AdditionDate',
  'AdditionDateAsc',
  'ReleaseDate',
  'SongCount',
  'SongRating',
  'FollowerCount',
  'ArtistType',
]).annotate({ identifier: 'ArtistSortRule' })

export type ArtistSortRule = Schema.Schema.Type<typeof ArtistSortRuleSchema>

export const CommentForApiContractSchema = Schema.StructWithRest(
  Schema.Struct({
    author: Schema.optionalKey(UserForApiContractSchema),
    authorName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    created: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    entry: Schema.optionalKey(EntryForApiContractSchema),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    message: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['author', 'authorName', 'created', 'entry', 'id', 'message'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CommentForApiContract' })

export type CommentForApiContract = Schema.Schema.Type<typeof CommentForApiContractSchema>

export const CommentForApiContractPartialFindResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(CommentForApiContractSchema))),
    term: Schema.optionalKey(Schema.NullOr(Schema.String)),
    totalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['items', 'term', 'totalCount'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CommentForApiContractPartialFindResult' })

export type CommentForApiContractPartialFindResult = Schema.Schema.Type<
  typeof CommentForApiContractPartialFindResultSchema
>

export const CommentOptionalFieldsSchema = Schema.Literals(['None', 'Entry']).annotate({
  identifier: 'CommentOptionalFields',
})

export type CommentOptionalFields = Schema.Schema.Type<typeof CommentOptionalFieldsSchema>

export const CommentSortRuleSchema = Schema.Literals([
  'CreateDateDescending',
  'CreateDate',
]).annotate({ identifier: 'CommentSortRule' })

export type CommentSortRule = Schema.Schema.Type<typeof CommentSortRuleSchema>

export const ContentLanguagePreferenceSchema = Schema.Literals([
  'Default',
  'Japanese',
  'Romaji',
  'English',
]).annotate({ identifier: 'ContentLanguagePreference' })

export type ContentLanguagePreference = Schema.Schema.Type<typeof ContentLanguagePreferenceSchema>

export const UserReportTypeSchema = Schema.Literals([
  'MaliciousIP',
  'Spamming',
  'RemovePermissions',
  'Other',
]).annotate({ identifier: 'UserReportType' })

export type UserReportType = Schema.Schema.Type<typeof UserReportTypeSchema>

export const CreateReportModelSchema = Schema.StructWithRest(
  Schema.Struct({
    reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
    reportType: Schema.optionalKey(UserReportTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['reason', 'reportType'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CreateReportModel' })

export type CreateReportModel = Schema.Schema.Type<typeof CreateReportModelSchema>

export const DiscussionFolderContractSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    lastTopicAuthor: Schema.optionalKey(UserForApiContractSchema),
    lastTopicDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    topicCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['description', 'id', 'lastTopicAuthor', 'lastTopicDate', 'name', 'topicCount'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ identifier: 'DiscussionFolderContract' })

export type DiscussionFolderContract = Schema.Schema.Type<typeof DiscussionFolderContractSchema>

export const DiscussionFolderOptionalFieldsSchema = Schema.Literals([
  'None',
  'LastTopic',
  'TopicCount',
]).annotate({ identifier: 'DiscussionFolderOptionalFields' })

export type DiscussionFolderOptionalFields = Schema.Schema.Type<
  typeof DiscussionFolderOptionalFieldsSchema
>

export const DiscussionTopicContractSchema = Schema.StructWithRest(
  Schema.Struct({
    author: Schema.optionalKey(UserForApiContractSchema),
    commentCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    comments: Schema.optionalKey(Schema.NullOr(Schema.Array(CommentForApiContractSchema))),
    content: Schema.optionalKey(Schema.NullOr(Schema.String)),
    created: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    folderId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    lastComment: Schema.optionalKey(CommentForApiContractSchema),
    locked: Schema.optionalKey(Schema.Boolean),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'author',
          'commentCount',
          'comments',
          'content',
          'created',
          'folderId',
          'id',
          'lastComment',
          'locked',
          'name',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'DiscussionTopicContract' })

export type DiscussionTopicContract = Schema.Schema.Type<typeof DiscussionTopicContractSchema>

export const DiscussionTopicContractPartialFindResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(DiscussionTopicContractSchema))),
    term: Schema.optionalKey(Schema.NullOr(Schema.String)),
    totalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['items', 'term', 'totalCount'].includes(key)),
    ),
  )
  .annotate({ identifier: 'DiscussionTopicContractPartialFindResult' })

export type DiscussionTopicContractPartialFindResult = Schema.Schema.Type<
  typeof DiscussionTopicContractPartialFindResultSchema
>

export const DiscussionTopicOptionalFieldsSchema = Schema.Literals([
  'None',
  'Comments',
  'CommentCount',
  'Content',
  'LastComment',
  'All',
]).annotate({ identifier: 'DiscussionTopicOptionalFields' })

export type DiscussionTopicOptionalFields = Schema.Schema.Type<
  typeof DiscussionTopicOptionalFieldsSchema
>

export const DiscussionTopicSortRuleSchema = Schema.Literals([
  'None',
  'Name',
  'DateCreated',
  'LastCommentDate',
]).annotate({ identifier: 'DiscussionTopicSortRule' })

export type DiscussionTopicSortRule = Schema.Schema.Type<typeof DiscussionTopicSortRuleSchema>

export const DistanceUnitSchema = Schema.Literals(['Kilometers', 'Miles']).annotate({
  identifier: 'DistanceUnit',
})

export type DistanceUnit = Schema.Schema.Type<typeof DistanceUnitSchema>

export const EnglishTranslatedStringContractSchema = Schema.StructWithRest(
  Schema.Struct({
    english: Schema.optionalKey(Schema.NullOr(Schema.String)),
    original: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['english', 'original'].includes(key)),
    ),
  )
  .annotate({ identifier: 'EnglishTranslatedStringContract' })

export type EnglishTranslatedStringContract = Schema.Schema.Type<
  typeof EnglishTranslatedStringContractSchema
>

export const EntryEditDataContractSchema = Schema.StructWithRest(
  Schema.Struct({
    time: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    userId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    userName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['time', 'userId', 'userName'].includes(key)),
    ),
  )
  .annotate({ identifier: 'EntryEditDataContract' })

export type EntryEditDataContract = Schema.Schema.Type<typeof EntryEditDataContractSchema>

export const EntryForApiContractPartialFindResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(EntryForApiContractSchema))),
    term: Schema.optionalKey(Schema.NullOr(Schema.String)),
    totalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['items', 'term', 'totalCount'].includes(key)),
    ),
  )
  .annotate({ identifier: 'EntryForApiContractPartialFindResult' })

export type EntryForApiContractPartialFindResult = Schema.Schema.Type<
  typeof EntryForApiContractPartialFindResultSchema
>

export const EntryOptionalFieldsSchema = Schema.Literals([
  'None',
  'AdditionalNames',
  'Description',
  'MainPicture',
  'Names',
  'PVs',
  'Tags',
  'WebLinks',
]).annotate({ identifier: 'EntryOptionalFields' })

export type EntryOptionalFields = Schema.Schema.Type<typeof EntryOptionalFieldsSchema>

export const EntrySortRuleSchema = Schema.Literals([
  'None',
  'Name',
  'AdditionDate',
  'ActivityDate',
]).annotate({ identifier: 'EntrySortRule' })

export type EntrySortRule = Schema.Schema.Type<typeof EntrySortRuleSchema>

export const EntryTypesSchema = Schema.Literals([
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
]).annotate({ identifier: 'EntryTypes' })

export type EntryTypes = Schema.Schema.Type<typeof EntryTypesSchema>

export const EventReportTypeSchema = Schema.Literals([
  'InvalidInfo',
  'Duplicate',
  'Inappropriate',
  'Other',
]).annotate({ identifier: 'EventReportType' })

export type EventReportType = Schema.Schema.Type<typeof EventReportTypeSchema>

export const EventSortRuleSchema = Schema.Literals([
  'None',
  'Name',
  'Date',
  'AdditionDate',
  'SeriesName',
  'VenueName',
]).annotate({ identifier: 'EventSortRule' })

export type EventSortRule = Schema.Schema.Type<typeof EventSortRuleSchema>

export const LocalizedStringWithIdContractSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    language: Schema.optionalKey(ContentLanguageSelectionSchema),
    value: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'language', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'LocalizedStringWithIdContract' })

export type LocalizedStringWithIdContract = Schema.Schema.Type<
  typeof LocalizedStringWithIdContractSchema
>

export const LogicalGroupingSchema = Schema.Literals(['And', 'Or']).annotate({
  identifier: 'LogicalGrouping',
})

export type LogicalGrouping = Schema.Schema.Type<typeof LogicalGroupingSchema>

export const NameMatchModeSchema = Schema.Literals([
  'Auto',
  'Partial',
  'StartsWith',
  'Exact',
  'Words',
]).annotate({ identifier: 'NameMatchMode' })

export type NameMatchMode = Schema.Schema.Type<typeof NameMatchModeSchema>

export const SongContractSchema = Schema.StructWithRest(
  Schema.Struct({
    additionalNames: Schema.optionalKey(Schema.NullOr(Schema.String)),
    artistString: Schema.optionalKey(Schema.NullOr(Schema.String)),
    createDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    deleted: Schema.optionalKey(Schema.Boolean),
    favoritedTimes: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    lengthSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    nicoId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    publishDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    pvServices: Schema.optionalKey(PVServicesSchema),
    ratingScore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    songType: Schema.optionalKey(SongTypeSchema),
    status: Schema.optionalKey(EntryStatusSchema),
    thumbUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    version: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'additionalNames',
          'artistString',
          'createDate',
          'deleted',
          'favoritedTimes',
          'id',
          'lengthSeconds',
          'name',
          'nicoId',
          'publishDate',
          'pvServices',
          'ratingScore',
          'songType',
          'status',
          'thumbUrl',
          'version',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'SongContract' })

export type SongContract = Schema.Schema.Type<typeof SongContractSchema>

export const PVForSongContractSchema = Schema.StructWithRest(
  Schema.Struct({
    author: Schema.optionalKey(Schema.NullOr(Schema.String)),
    createdBy: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    disabled: Schema.optionalKey(Schema.Boolean),
    extendedMetadata: Schema.optionalKey(PVExtendedMetadataSchema),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    length: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    publishDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    pvId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    pvType: Schema.optionalKey(PVTypeSchema),
    service: Schema.optionalKey(PVServiceSchema),
    song: Schema.optionalKey(SongContractSchema),
    thumbUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'author',
          'createdBy',
          'disabled',
          'extendedMetadata',
          'id',
          'length',
          'name',
          'publishDate',
          'pvId',
          'pvType',
          'service',
          'song',
          'thumbUrl',
          'url',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'PVForSongContract' })

export type PVForSongContract = Schema.Schema.Type<typeof PVForSongContractSchema>

export const PVForSongContractPartialFindResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(PVForSongContractSchema))),
    term: Schema.optionalKey(Schema.NullOr(Schema.String)),
    totalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['items', 'term', 'totalCount'].includes(key)),
    ),
  )
  .annotate({ identifier: 'PVForSongContractPartialFindResult' })

export type PVForSongContractPartialFindResult = Schema.Schema.Type<
  typeof PVForSongContractPartialFindResultSchema
>

export const PurchaseStatusesSchema = Schema.Literals([
  'Nothing',
  'Wishlisted',
  'Ordered',
  'Owned',
  'All',
]).annotate({ identifier: 'PurchaseStatuses' })

export type PurchaseStatuses = Schema.Schema.Type<typeof PurchaseStatusesSchema>

export const RatedSongForUserForApiContractSchema = Schema.StructWithRest(
  Schema.Struct({
    date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    rating: Schema.optionalKey(SongVoteRatingSchema),
    song: Schema.optionalKey(SongForApiContractSchema),
    user: Schema.optionalKey(UserForApiContractSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['date', 'rating', 'song', 'user'].includes(key)),
    ),
  )
  .annotate({ identifier: 'RatedSongForUserForApiContract' })

export type RatedSongForUserForApiContract = Schema.Schema.Type<
  typeof RatedSongForUserForApiContractSchema
>

export const RatedSongForUserForApiContractPartialFindResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(RatedSongForUserForApiContractSchema))),
    term: Schema.optionalKey(Schema.NullOr(Schema.String)),
    totalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['items', 'term', 'totalCount'].includes(key)),
    ),
  )
  .annotate({ identifier: 'RatedSongForUserForApiContractPartialFindResult' })

export type RatedSongForUserForApiContractPartialFindResult = Schema.Schema.Type<
  typeof RatedSongForUserForApiContractPartialFindResultSchema
>

export const RatedSongForUserSortRuleSchema = Schema.Literals([
  'None',
  'Name',
  'AdditionDate',
  'PublishDate',
  'FavoritedTimes',
  'RatingScore',
  'RatingDate',
]).annotate({ identifier: 'RatedSongForUserSortRule' })

export type RatedSongForUserSortRule = Schema.Schema.Type<typeof RatedSongForUserSortRuleSchema>

export const RelatedSongsContractSchema = Schema.StructWithRest(
  Schema.Struct({
    artistMatches: Schema.optionalKey(Schema.NullOr(Schema.Array(SongForApiContractSchema))),
    likeMatches: Schema.optionalKey(Schema.NullOr(Schema.Array(SongForApiContractSchema))),
    tagMatches: Schema.optionalKey(Schema.NullOr(Schema.Array(SongForApiContractSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['artistMatches', 'likeMatches', 'tagMatches'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'RelatedSongsContract' })

export type RelatedSongsContract = Schema.Schema.Type<typeof RelatedSongsContractSchema>

export const ReleaseEventForApiContractPartialFindResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(ReleaseEventForApiContractSchema))),
    term: Schema.optionalKey(Schema.NullOr(Schema.String)),
    totalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['items', 'term', 'totalCount'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ReleaseEventForApiContractPartialFindResult' })

export type ReleaseEventForApiContractPartialFindResult = Schema.Schema.Type<
  typeof ReleaseEventForApiContractPartialFindResultSchema
>

export const ReleaseEventOptionalFieldsSchema = Schema.Literals([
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
]).annotate({ identifier: 'ReleaseEventOptionalFields' })

export type ReleaseEventOptionalFields = Schema.Schema.Type<typeof ReleaseEventOptionalFieldsSchema>

export const ReleaseEventSeriesForApiContractSchema = Schema.StructWithRest(
  Schema.Struct({
    additionalNames: Schema.optionalKey(Schema.NullOr(Schema.String)),
    category: Schema.optionalKey(EventCategorySchema),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    events: Schema.optionalKey(Schema.NullOr(Schema.Array(ReleaseEventForApiContractSchema))),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    mainPicture: Schema.optionalKey(EntryThumbForApiContractSchema),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    names: Schema.optionalKey(Schema.NullOr(Schema.Array(LocalizedStringContractSchema))),
    status: Schema.optionalKey(EntryStatusSchema),
    urlSlug: Schema.optionalKey(Schema.NullOr(Schema.String)),
    version: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    webLinks: Schema.optionalKey(Schema.NullOr(Schema.Array(WebLinkForApiContractSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'additionalNames',
          'category',
          'description',
          'events',
          'id',
          'mainPicture',
          'name',
          'names',
          'status',
          'urlSlug',
          'version',
          'webLinks',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ReleaseEventSeriesForApiContract' })

export type ReleaseEventSeriesForApiContract = Schema.Schema.Type<
  typeof ReleaseEventSeriesForApiContractSchema
>

export const ReleaseEventSeriesForApiContractPartialFindResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(ReleaseEventSeriesForApiContractSchema))),
    term: Schema.optionalKey(Schema.NullOr(Schema.String)),
    totalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['items', 'term', 'totalCount'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ReleaseEventSeriesForApiContractPartialFindResult' })

export type ReleaseEventSeriesForApiContractPartialFindResult = Schema.Schema.Type<
  typeof ReleaseEventSeriesForApiContractPartialFindResultSchema
>

export const ReleaseEventSeriesForEditForApiContractSchema = Schema.StructWithRest(
  Schema.Struct({
    category: Schema.optionalKey(EventCategorySchema),
    defaultNameLanguage: Schema.optionalKey(ContentLanguageSelectionSchema),
    deleted: Schema.optionalKey(Schema.Boolean),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    mainPicture: Schema.optionalKey(EntryThumbForApiContractSchema),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    names: Schema.optionalKey(Schema.NullOr(Schema.Array(LocalizedStringWithIdContractSchema))),
    status: Schema.optionalKey(EntryStatusSchema),
    webLinks: Schema.optionalKey(Schema.NullOr(Schema.Array(WebLinkForApiContractSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'category',
          'defaultNameLanguage',
          'deleted',
          'description',
          'id',
          'mainPicture',
          'name',
          'names',
          'status',
          'webLinks',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ReleaseEventSeriesForEditForApiContract' })

export type ReleaseEventSeriesForEditForApiContract = Schema.Schema.Type<
  typeof ReleaseEventSeriesForEditForApiContractSchema
>

export const ReleaseEventSeriesOptionalFieldsSchema = Schema.Literals([
  'None',
  'AdditionalNames',
  'Description',
  'Events',
  'MainPicture',
  'Names',
  'WebLinks',
]).annotate({ identifier: 'ReleaseEventSeriesOptionalFields' })

export type ReleaseEventSeriesOptionalFields = Schema.Schema.Type<
  typeof ReleaseEventSeriesOptionalFieldsSchema
>

export const SongForApiContractPartialFindResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(SongForApiContractSchema))),
    term: Schema.optionalKey(Schema.NullOr(Schema.String)),
    totalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['items', 'term', 'totalCount'].includes(key)),
    ),
  )
  .annotate({ identifier: 'SongForApiContractPartialFindResult' })

export type SongForApiContractPartialFindResult = Schema.Schema.Type<
  typeof SongForApiContractPartialFindResultSchema
>

export const SongInListEditContractSchema = Schema.StructWithRest(
  Schema.Struct({
    notes: Schema.optionalKey(Schema.NullOr(Schema.String)),
    order: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    song: Schema.optionalKey(SongForApiContractSchema),
    songInListId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['notes', 'order', 'song', 'songInListId'].includes(key)),
    ),
  )
  .annotate({ identifier: 'SongInListEditContract' })

export type SongInListEditContract = Schema.Schema.Type<typeof SongInListEditContractSchema>

export const SongInListForApiContractSchema = Schema.StructWithRest(
  Schema.Struct({
    notes: Schema.optionalKey(Schema.NullOr(Schema.String)),
    order: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    song: Schema.optionalKey(SongForApiContractSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['notes', 'order', 'song'].includes(key)),
    ),
  )
  .annotate({ identifier: 'SongInListForApiContract' })

export type SongInListForApiContract = Schema.Schema.Type<typeof SongInListForApiContractSchema>

export const SongInListForApiContractPartialFindResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(SongInListForApiContractSchema))),
    term: Schema.optionalKey(Schema.NullOr(Schema.String)),
    totalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['items', 'term', 'totalCount'].includes(key)),
    ),
  )
  .annotate({ identifier: 'SongInListForApiContractPartialFindResult' })

export type SongInListForApiContractPartialFindResult = Schema.Schema.Type<
  typeof SongInListForApiContractPartialFindResultSchema
>

export const SongListForApiContractSchema = Schema.StructWithRest(
  Schema.Struct({
    author: Schema.optionalKey(UserForApiContractSchema),
    deleted: Schema.optionalKey(Schema.Boolean),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    eventDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    events: Schema.optionalKey(Schema.NullOr(Schema.Array(ReleaseEventForApiContractSchema))),
    featuredCategory: Schema.optionalKey(SongListFeaturedCategorySchema),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    latestComments: Schema.optionalKey(Schema.NullOr(Schema.Array(CommentForApiContractSchema))),
    mainPicture: Schema.optionalKey(EntryThumbForApiContractSchema),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    status: Schema.optionalKey(EntryStatusSchema),
    tags: Schema.optionalKey(Schema.NullOr(Schema.Array(TagUsageForApiContractSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'author',
          'deleted',
          'description',
          'eventDate',
          'events',
          'featuredCategory',
          'id',
          'latestComments',
          'mainPicture',
          'name',
          'status',
          'tags',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'SongListForApiContract' })

export type SongListForApiContract = Schema.Schema.Type<typeof SongListForApiContractSchema>

export const SongListForApiContractPartialFindResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(SongListForApiContractSchema))),
    term: Schema.optionalKey(Schema.NullOr(Schema.String)),
    totalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['items', 'term', 'totalCount'].includes(key)),
    ),
  )
  .annotate({ identifier: 'SongListForApiContractPartialFindResult' })

export type SongListForApiContractPartialFindResult = Schema.Schema.Type<
  typeof SongListForApiContractPartialFindResultSchema
>

export const SongListForEditForApiContractSchema = Schema.StructWithRest(
  Schema.Struct({
    deleted: Schema.optionalKey(Schema.Boolean),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    eventDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    featuredCategory: Schema.optionalKey(SongListFeaturedCategorySchema),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    mainPicture: Schema.optionalKey(EntryThumbForApiContractSchema),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    songLinks: Schema.optionalKey(Schema.NullOr(Schema.Array(SongInListEditContractSchema))),
    status: Schema.optionalKey(EntryStatusSchema),
    updateNotes: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'deleted',
          'description',
          'eventDate',
          'featuredCategory',
          'id',
          'mainPicture',
          'name',
          'songLinks',
          'status',
          'updateNotes',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'SongListForEditForApiContract' })

export type SongListForEditForApiContract = Schema.Schema.Type<
  typeof SongListForEditForApiContractSchema
>

export const SongListOptionalFieldsSchema = Schema.Literals([
  'None',
  'Description',
  'Events',
  'MainPicture',
  'Tags',
]).annotate({ identifier: 'SongListOptionalFields' })

export type SongListOptionalFields = Schema.Schema.Type<typeof SongListOptionalFieldsSchema>

export const SongListSortRuleSchema = Schema.Literals([
  'None',
  'Name',
  'Date',
  'CreateDate',
]).annotate({ identifier: 'SongListSortRule' })

export type SongListSortRule = Schema.Schema.Type<typeof SongListSortRuleSchema>

export const SongOptionalFieldsSchema = Schema.Literals([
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
]).annotate({ identifier: 'SongOptionalFields' })

export type SongOptionalFields = Schema.Schema.Type<typeof SongOptionalFieldsSchema>

export const SongRatingContractSchema = Schema.StructWithRest(
  Schema.Struct({ rating: Schema.optionalKey(SongVoteRatingSchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['rating'].includes(key))))
  .annotate({ identifier: 'SongRatingContract' })

export type SongRatingContract = Schema.Schema.Type<typeof SongRatingContractSchema>

export const SongSortRuleSchema = Schema.Literals([
  'None',
  'Name',
  'AdditionDate',
  'PublishDate',
  'FavoritedTimes',
  'RatingScore',
  'TagUsageCount',
  'SongType',
]).annotate({ identifier: 'SongSortRule' })

export type SongSortRule = Schema.Schema.Type<typeof SongSortRuleSchema>

export const SongVocalistSelectionSchema = Schema.Literals([
  'Nothing',
  'Vocaloid',
  'UTAU',
  'Other',
]).annotate({ identifier: 'SongVocalistSelection' })

export type SongVocalistSelection = Schema.Schema.Type<typeof SongVocalistSelectionSchema>

export const SortDirectionSchema = Schema.Literals(['Ascending', 'Descending']).annotate({
  identifier: 'SortDirection',
})

export type SortDirection = Schema.Schema.Type<typeof SortDirectionSchema>

export const TagForApiContractSchema = Schema.StructWithRest(
  Schema.Struct({
    additionalNames: Schema.optionalKey(Schema.NullOr(Schema.String)),
    aliasedTo: Schema.optionalKey(TagBaseContractSchema),
    categoryName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    createDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    defaultNameLanguage: Schema.optionalKey(ContentLanguageSelectionSchema),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    mainPicture: Schema.optionalKey(EntryThumbForApiContractSchema),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    names: Schema.optionalKey(Schema.NullOr(Schema.Array(LocalizedStringWithIdContractSchema))),
    parent: Schema.optionalKey(TagBaseContractSchema),
    relatedTags: Schema.optionalKey(Schema.NullOr(Schema.Array(TagBaseContractSchema))),
    status: Schema.optionalKey(EntryStatusSchema),
    targets: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    translatedDescription: Schema.optionalKey(EnglishTranslatedStringContractSchema),
    urlSlug: Schema.optionalKey(Schema.NullOr(Schema.String)),
    usageCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    version: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    webLinks: Schema.optionalKey(Schema.NullOr(Schema.Array(WebLinkForApiContractSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'additionalNames',
          'aliasedTo',
          'categoryName',
          'createDate',
          'defaultNameLanguage',
          'description',
          'id',
          'mainPicture',
          'name',
          'names',
          'parent',
          'relatedTags',
          'status',
          'targets',
          'translatedDescription',
          'urlSlug',
          'usageCount',
          'version',
          'webLinks',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'TagForApiContract' })

export type TagForApiContract = Schema.Schema.Type<typeof TagForApiContractSchema>

export const TagForApiContractPartialFindResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(TagForApiContractSchema))),
    term: Schema.optionalKey(Schema.NullOr(Schema.String)),
    totalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['items', 'term', 'totalCount'].includes(key)),
    ),
  )
  .annotate({ identifier: 'TagForApiContractPartialFindResult' })

export type TagForApiContractPartialFindResult = Schema.Schema.Type<
  typeof TagForApiContractPartialFindResultSchema
>

export const TagOptionalFieldsSchema = Schema.Literals([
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
]).annotate({ identifier: 'TagOptionalFields' })

export type TagOptionalFields = Schema.Schema.Type<typeof TagOptionalFieldsSchema>

export const TagReportTypeSchema = Schema.Literals([
  'InvalidInfo',
  'Duplicate',
  'Inappropriate',
  'Other',
]).annotate({ identifier: 'TagReportType' })

export type TagReportType = Schema.Schema.Type<typeof TagReportTypeSchema>

export const TagSortRuleSchema = Schema.Literals([
  'Nothing',
  'Name',
  'AdditionDate',
  'UsageCount',
]).annotate({ identifier: 'TagSortRule' })

export type TagSortRule = Schema.Schema.Type<typeof TagSortRuleSchema>

export const TagTargetTypesSchema = Schema.Literals([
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
]).annotate({ identifier: 'TagTargetTypes' })

export type TagTargetTypes = Schema.Schema.Type<typeof TagTargetTypesSchema>

export const TopSongsDateFilterTypeSchema = Schema.Literals([
  'CreateDate',
  'PublishDate',
  'Popularity',
]).annotate({ identifier: 'TopSongsDateFilterType' })

export type TopSongsDateFilterType = Schema.Schema.Type<typeof TopSongsDateFilterTypeSchema>

export const UserEventRelationshipTypeSchema = Schema.Literals([
  'Interested',
  'Attending',
]).annotate({ identifier: 'UserEventRelationshipType' })

export type UserEventRelationshipType = Schema.Schema.Type<typeof UserEventRelationshipTypeSchema>

export const UserForApiContractPartialFindResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(UserForApiContractSchema))),
    term: Schema.optionalKey(Schema.NullOr(Schema.String)),
    totalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['items', 'term', 'totalCount'].includes(key)),
    ),
  )
  .annotate({ identifier: 'UserForApiContractPartialFindResult' })

export type UserForApiContractPartialFindResult = Schema.Schema.Type<
  typeof UserForApiContractPartialFindResultSchema
>

export const UserInboxTypeSchema = Schema.Literals([
  'Nothing',
  'Received',
  'Sent',
  'Notifications',
]).annotate({ identifier: 'UserInboxType' })

export type UserInboxType = Schema.Schema.Type<typeof UserInboxTypeSchema>

export const UserMessageContractSchema = Schema.StructWithRest(
  Schema.Struct({
    body: Schema.optionalKey(Schema.NullOr(Schema.String)),
    createdFormatted: Schema.optionalKey(Schema.NullOr(Schema.String)),
    highPriority: Schema.optionalKey(Schema.Boolean),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    inbox: Schema.optionalKey(UserInboxTypeSchema),
    read: Schema.optionalKey(Schema.Boolean),
    receiver: Schema.optionalKey(UserForApiContractSchema),
    sender: Schema.optionalKey(UserForApiContractSchema),
    subject: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'body',
          'createdFormatted',
          'highPriority',
          'id',
          'inbox',
          'read',
          'receiver',
          'sender',
          'subject',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'UserMessageContract' })

export type UserMessageContract = Schema.Schema.Type<typeof UserMessageContractSchema>

export const UserMessageContractPartialFindResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(UserMessageContractSchema))),
    term: Schema.optionalKey(Schema.NullOr(Schema.String)),
    totalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['items', 'term', 'totalCount'].includes(key)),
    ),
  )
  .annotate({ identifier: 'UserMessageContractPartialFindResult' })

export type UserMessageContractPartialFindResult = Schema.Schema.Type<
  typeof UserMessageContractPartialFindResultSchema
>

export const UserOptionalFieldsSchema = Schema.Literals([
  'None',
  'KnownLanguages',
  'MainPicture',
  'OldUsernames',
]).annotate({ identifier: 'UserOptionalFields' })

export type UserOptionalFields = Schema.Schema.Type<typeof UserOptionalFieldsSchema>

export const UserSortRuleSchema = Schema.Literals(['RegisterDate', 'Name', 'Group']).annotate({
  identifier: 'UserSortRule',
})

export type UserSortRule = Schema.Schema.Type<typeof UserSortRuleSchema>

export const VenueForApiContractPartialFindResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(VenueForApiContractSchema))),
    term: Schema.optionalKey(Schema.NullOr(Schema.String)),
    totalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['items', 'term', 'totalCount'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VenueForApiContractPartialFindResult' })

export type VenueForApiContractPartialFindResult = Schema.Schema.Type<
  typeof VenueForApiContractPartialFindResultSchema
>

export const VenueOptionalFieldsSchema = Schema.Literals([
  'None',
  'AdditionalNames',
  'Description',
  'Events',
  'Names',
  'WebLinks',
]).annotate({ identifier: 'VenueOptionalFields' })

export type VenueOptionalFields = Schema.Schema.Type<typeof VenueOptionalFieldsSchema>

export const VenueReportTypeSchema = Schema.Literals([
  'InvalidInfo',
  'Duplicate',
  'Inappropriate',
  'Other',
]).annotate({ identifier: 'VenueReportType' })

export type VenueReportType = Schema.Schema.Type<typeof VenueReportTypeSchema>

export const VenueSortRuleSchema = Schema.Literals(['None', 'Name', 'Distance']).annotate({
  identifier: 'VenueSortRule',
})

export type VenueSortRule = Schema.Schema.Type<typeof VenueSortRuleSchema>
