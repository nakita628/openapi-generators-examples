import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const UserGroupIdSchema = Schema.Literals([
  'Nothing',
  'Limited',
  'Regular',
  'Trusted',
  'Moderator',
  'Admin',
])

export type UserGroupId = Schema.Schema.Type<typeof UserGroupIdSchema>

export const UserLanguageProficiencySchema = Schema.Literals([
  'Nothing',
  'Basics',
  'Intermediate',
  'Advanced',
  'Native',
])

export type UserLanguageProficiency = Schema.Schema.Type<typeof UserLanguageProficiencySchema>

export const UserKnownLanguageContractSchema = Schema.StructWithRest(
  Schema.Struct({
    cultureCode: Schema.optionalKey(Schema.NullOr(Schema.String)),
    proficiency: Schema.optionalKey(UserLanguageProficiencySchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['cultureCode', 'proficiency'].includes(key)),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['mime', 'name', 'urlOriginal', 'urlSmallThumb', 'urlThumb', 'urlTinyThumb'].includes(key),
    ),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['date', 'oldName'].includes(key)),
  ),
)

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
).check(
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

export type UserForApiContract = Schema.Schema.Type<typeof UserForApiContractSchema>

export const EntryStatusSchema = Schema.Literals(['Draft', 'Finished', 'Approved', 'Locked'])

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
).check(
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

export type ArchivedObjectVersionForApiContract = Schema.Schema.Type<
  typeof ArchivedObjectVersionForApiContractSchema
>

export const EntryEditEventSchema = Schema.Literals(['Created', 'Updated', 'Deleted', 'Restored'])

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
])

export type ArtistType = Schema.Schema.Type<typeof ArtistTypeSchema>

export const ContentLanguageSelectionSchema = Schema.Literals([
  'Unspecified',
  'Japanese',
  'Romaji',
  'English',
])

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
])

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
])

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
])

export type EventCategory = Schema.Schema.Type<typeof EventCategorySchema>

export const LocalizedStringContractSchema = Schema.StructWithRest(
  Schema.Struct({
    language: Schema.optionalKey(ContentLanguageSelectionSchema),
    value: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['language', 'value'].includes(key)),
  ),
)

export type LocalizedStringContract = Schema.Schema.Type<typeof LocalizedStringContractSchema>

export const PVExtendedMetadataSchema = Schema.StructWithRest(
  Schema.Struct({ json: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['json'].includes(key))))

export type PVExtendedMetadata = Schema.Schema.Type<typeof PVExtendedMetadataSchema>

export const PVTypeSchema = Schema.Literals(['Original', 'Reprint', 'Other'])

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
])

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
).check(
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

export type PVContract = Schema.Schema.Type<typeof PVContractSchema>

export const SongListFeaturedCategorySchema = Schema.Literals([
  'Nothing',
  'Concerts',
  'VocaloidRanking',
  'Pools',
  'Other',
])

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
])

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['additionalNames', 'categoryName', 'id', 'name', 'urlSlug'].includes(key),
    ),
  ),
)

export type TagBaseContract = Schema.Schema.Type<typeof TagBaseContractSchema>

export const TagUsageForApiContractSchema = Schema.StructWithRest(
  Schema.Struct({
    count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    tag: Schema.optionalKey(TagBaseContractSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['count', 'tag'].includes(key))),
)

export type TagUsageForApiContract = Schema.Schema.Type<typeof TagUsageForApiContractSchema>

export const WebLinkCategorySchema = Schema.Literals([
  'Official',
  'Commercial',
  'Reference',
  'Other',
])

export type WebLinkCategory = Schema.Schema.Type<typeof WebLinkCategorySchema>

export const ArchivedWebLinkContractSchema = Schema.StructWithRest(
  Schema.Struct({
    category: Schema.optionalKey(WebLinkCategorySchema),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    disabled: Schema.optionalKey(Schema.Boolean),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['category', 'description', 'disabled', 'url'].includes(key)),
  ),
)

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
).check(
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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['archivedVersion', 'author', 'createDate', 'editEvent', 'entry'].includes(key),
    ),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['items', 'term', 'totalCount'].includes(key)),
  ),
)

export type ActivityEntryForApiContractPartialFindResult = Schema.Schema.Type<
  typeof ActivityEntryForApiContractPartialFindResultSchema
>

export const ActivityEntryOptionalFieldsSchema = Schema.Literals([
  'None',
  'ArchivedVersion',
  'Entry',
])

export type ActivityEntryOptionalFields = Schema.Schema.Type<
  typeof ActivityEntryOptionalFieldsSchema
>

export const ActivityEntrySortRuleSchema = Schema.Literals(['CreateDateDescending', 'CreateDate'])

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
])

export type AdvancedFilterType = Schema.Schema.Type<typeof AdvancedFilterTypeSchema>

export const AdvancedSearchFilterParamsSchema = Schema.StructWithRest(
  Schema.Struct({
    filterType: Schema.optionalKey(AdvancedFilterTypeSchema),
    negate: Schema.optionalKey(Schema.Boolean),
    param: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['filterType', 'negate', 'param'].includes(key)),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['day', 'formatted', 'isEmpty', 'month', 'year'].includes(key),
    ),
  ),
)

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
).check(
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
])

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['artist', 'effectiveRoles', 'id', 'name', 'roles'].includes(key),
    ),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['category', 'description', 'descriptionOrUrl', 'disabled', 'id', 'url'].includes(key),
    ),
  ),
)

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
).check(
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

export type ReleaseEventSeriesContract = Schema.Schema.Type<typeof ReleaseEventSeriesContractSchema>

export const SongListBaseContractSchema = Schema.StructWithRest(
  Schema.Struct({
    featuredCategory: Schema.optionalKey(SongListFeaturedCategorySchema),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['featuredCategory', 'id', 'name'].includes(key)),
  ),
)

export type SongListBaseContract = Schema.Schema.Type<typeof SongListBaseContractSchema>

export const OptionalGeoPointContractSchema = Schema.StructWithRest(
  Schema.Struct({
    formatted: Schema.optionalKey(Schema.NullOr(Schema.String)),
    hasValue: Schema.optionalKey(Schema.Boolean),
    latitude: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    longitude: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['formatted', 'hasValue', 'latitude', 'longitude'].includes(key),
    ),
  ),
)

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
).check(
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
).check(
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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['category', 'description', 'descriptionOrUrl', 'disabled', 'id', 'url'].includes(key),
    ),
  ),
)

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
).check(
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
).check(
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
).check(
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

export type AlbumContract = Schema.Schema.Type<typeof AlbumContractSchema>

export const DiscMediaTypeSchema = Schema.Literals(['Audio', 'Video'])

export type DiscMediaType = Schema.Schema.Type<typeof DiscMediaTypeSchema>

export const AlbumDiscPropertiesContractSchema = Schema.StructWithRest(
  Schema.Struct({
    discNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    mediaType: Schema.optionalKey(DiscMediaTypeSchema),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['discNumber', 'id', 'mediaType', 'name'].includes(key)),
  ),
)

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
])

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
])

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['artist', 'categories', 'effectiveRoles', 'isSupport', 'name', 'roles'].includes(key),
    ),
  ),
)

export type ArtistForAlbumForApiContract = Schema.Schema.Type<
  typeof ArtistForAlbumForApiContractSchema
>

export const AlbumIdentifierContractSchema = Schema.StructWithRest(
  Schema.Struct({ value: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['value'].includes(key))))

export type AlbumIdentifierContract = Schema.Schema.Type<typeof AlbumIdentifierContractSchema>

export const SongVoteRatingSchema = Schema.Literals(['Nothing', 'Dislike', 'Like', 'Favorite'])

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
).check(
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

export type ArtistForSongContract = Schema.Schema.Type<typeof ArtistForSongContractSchema>

export const TranslationTypeSchema = Schema.Literals(['Original', 'Romanized', 'Translation'])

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['cultureCode', 'id', 'source', 'translationType', 'url', 'value'].includes(key),
    ),
  ),
)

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
])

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
).check(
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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['discNumber', 'id', 'name', 'rating', 'song', 'trackNumber'].includes(key),
    ),
  ),
)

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
).check(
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

export type AlbumForApiContract = Schema.Schema.Type<typeof AlbumForApiContractSchema>

export const AlbumForApiContractPartialFindResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(AlbumForApiContractSchema))),
    term: Schema.optionalKey(Schema.NullOr(Schema.String)),
    totalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['items', 'term', 'totalCount'].includes(key)),
  ),
)

export type AlbumForApiContractPartialFindResult = Schema.Schema.Type<
  typeof AlbumForApiContractPartialFindResultSchema
>

export const MediaTypeSchema = Schema.Literals(['PhysicalDisc', 'DigitalDownload', 'Other'])

export type MediaType = Schema.Schema.Type<typeof MediaTypeSchema>

export const PurchaseStatusSchema = Schema.Literals(['Nothing', 'Wishlisted', 'Ordered', 'Owned'])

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['album', 'mediaType', 'purchaseStatus', 'rating', 'user'].includes(key),
    ),
  ),
)

export type AlbumForUserForApiContract = Schema.Schema.Type<typeof AlbumForUserForApiContractSchema>

export const AlbumForUserForApiContractPartialFindResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(AlbumForUserForApiContractSchema))),
    term: Schema.optionalKey(Schema.NullOr(Schema.String)),
    totalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['items', 'term', 'totalCount'].includes(key)),
  ),
)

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
])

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['albumId', 'date', 'id', 'languageCode', 'text', 'title', 'user'].includes(key),
    ),
  ),
)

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
])

export type AlbumSortRule = Schema.Schema.Type<typeof AlbumSortRuleSchema>

export const ArtistAlbumParticipationStatusSchema = Schema.Literals([
  'Everything',
  'OnlyMainAlbums',
  'OnlyCollaborations',
])

export type ArtistAlbumParticipationStatus = Schema.Schema.Type<
  typeof ArtistAlbumParticipationStatusSchema
>

export const ArtistLinkTypeSchema = Schema.Literals([
  'CharacterDesigner',
  'Group',
  'Illustrator',
  'Manager',
  'VoiceProvider',
])

export type ArtistLinkType = Schema.Schema.Type<typeof ArtistLinkTypeSchema>

export const ArtistForArtistForApiContractSchema = Schema.StructWithRest(
  Schema.Struct({
    artist: Schema.optionalKey(ArtistContractSchema),
    linkType: Schema.optionalKey(ArtistLinkTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['artist', 'linkType'].includes(key)),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['latestAlbums', 'latestEvents', 'latestSongs', 'popularAlbums', 'popularSongs'].includes(
        key,
      ),
    ),
  ),
)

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
).check(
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

export type ArtistForApiContract = Schema.Schema.Type<typeof ArtistForApiContractSchema>

export const ArtistForApiContractPartialFindResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(ArtistForApiContractSchema))),
    term: Schema.optionalKey(Schema.NullOr(Schema.String)),
    totalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['items', 'term', 'totalCount'].includes(key)),
  ),
)

export type ArtistForApiContractPartialFindResult = Schema.Schema.Type<
  typeof ArtistForApiContractPartialFindResultSchema
>

export const ArtistForUserForApiContractSchema = Schema.StructWithRest(
  Schema.Struct({
    artist: Schema.optionalKey(ArtistForApiContractSchema),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['artist', 'id'].includes(key))),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['items', 'term', 'totalCount'].includes(key)),
  ),
)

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
])

export type ArtistOptionalFields = Schema.Schema.Type<typeof ArtistOptionalFieldsSchema>

export const ArtistRelationsFieldsSchema = Schema.Literals([
  'None',
  'LatestAlbums',
  'LatestEvents',
  'LatestSongs',
  'PopularAlbums',
  'PopularSongs',
  'All',
])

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
])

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['author', 'authorName', 'created', 'entry', 'id', 'message'].includes(key),
    ),
  ),
)

export type CommentForApiContract = Schema.Schema.Type<typeof CommentForApiContractSchema>

export const CommentForApiContractPartialFindResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(CommentForApiContractSchema))),
    term: Schema.optionalKey(Schema.NullOr(Schema.String)),
    totalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['items', 'term', 'totalCount'].includes(key)),
  ),
)

export type CommentForApiContractPartialFindResult = Schema.Schema.Type<
  typeof CommentForApiContractPartialFindResultSchema
>

export const CommentOptionalFieldsSchema = Schema.Literals(['None', 'Entry'])

export type CommentOptionalFields = Schema.Schema.Type<typeof CommentOptionalFieldsSchema>

export const CommentSortRuleSchema = Schema.Literals(['CreateDateDescending', 'CreateDate'])

export type CommentSortRule = Schema.Schema.Type<typeof CommentSortRuleSchema>

export const ContentLanguagePreferenceSchema = Schema.Literals([
  'Default',
  'Japanese',
  'Romaji',
  'English',
])

export type ContentLanguagePreference = Schema.Schema.Type<typeof ContentLanguagePreferenceSchema>

export const UserReportTypeSchema = Schema.Literals([
  'MaliciousIP',
  'Spamming',
  'RemovePermissions',
  'Other',
])

export type UserReportType = Schema.Schema.Type<typeof UserReportTypeSchema>

export const CreateReportModelSchema = Schema.StructWithRest(
  Schema.Struct({
    reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
    reportType: Schema.optionalKey(UserReportTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['reason', 'reportType'].includes(key)),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['description', 'id', 'lastTopicAuthor', 'lastTopicDate', 'name', 'topicCount'].includes(key),
    ),
  ),
)

export type DiscussionFolderContract = Schema.Schema.Type<typeof DiscussionFolderContractSchema>

export const DiscussionFolderOptionalFieldsSchema = Schema.Literals([
  'None',
  'LastTopic',
  'TopicCount',
])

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
).check(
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

export type DiscussionTopicContract = Schema.Schema.Type<typeof DiscussionTopicContractSchema>

export const DiscussionTopicContractPartialFindResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(DiscussionTopicContractSchema))),
    term: Schema.optionalKey(Schema.NullOr(Schema.String)),
    totalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['items', 'term', 'totalCount'].includes(key)),
  ),
)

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
])

export type DiscussionTopicOptionalFields = Schema.Schema.Type<
  typeof DiscussionTopicOptionalFieldsSchema
>

export const DiscussionTopicSortRuleSchema = Schema.Literals([
  'None',
  'Name',
  'DateCreated',
  'LastCommentDate',
])

export type DiscussionTopicSortRule = Schema.Schema.Type<typeof DiscussionTopicSortRuleSchema>

export const DistanceUnitSchema = Schema.Literals(['Kilometers', 'Miles'])

export type DistanceUnit = Schema.Schema.Type<typeof DistanceUnitSchema>

export const EnglishTranslatedStringContractSchema = Schema.StructWithRest(
  Schema.Struct({
    english: Schema.optionalKey(Schema.NullOr(Schema.String)),
    original: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['english', 'original'].includes(key)),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['time', 'userId', 'userName'].includes(key)),
  ),
)

export type EntryEditDataContract = Schema.Schema.Type<typeof EntryEditDataContractSchema>

export const EntryForApiContractPartialFindResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(EntryForApiContractSchema))),
    term: Schema.optionalKey(Schema.NullOr(Schema.String)),
    totalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['items', 'term', 'totalCount'].includes(key)),
  ),
)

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
])

export type EntryOptionalFields = Schema.Schema.Type<typeof EntryOptionalFieldsSchema>

export const EntrySortRuleSchema = Schema.Literals(['None', 'Name', 'AdditionDate', 'ActivityDate'])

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
])

export type EntryTypes = Schema.Schema.Type<typeof EntryTypesSchema>

export const EventReportTypeSchema = Schema.Literals([
  'InvalidInfo',
  'Duplicate',
  'Inappropriate',
  'Other',
])

export type EventReportType = Schema.Schema.Type<typeof EventReportTypeSchema>

export const EventSortRuleSchema = Schema.Literals([
  'None',
  'Name',
  'Date',
  'AdditionDate',
  'SeriesName',
  'VenueName',
])

export type EventSortRule = Schema.Schema.Type<typeof EventSortRuleSchema>

export const LocalizedStringWithIdContractSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    language: Schema.optionalKey(ContentLanguageSelectionSchema),
    value: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'language', 'value'].includes(key)),
  ),
)

export type LocalizedStringWithIdContract = Schema.Schema.Type<
  typeof LocalizedStringWithIdContractSchema
>

export const LogicalGroupingSchema = Schema.Literals(['And', 'Or'])

export type LogicalGrouping = Schema.Schema.Type<typeof LogicalGroupingSchema>

export const NameMatchModeSchema = Schema.Literals([
  'Auto',
  'Partial',
  'StartsWith',
  'Exact',
  'Words',
])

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
).check(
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
).check(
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

export type PVForSongContract = Schema.Schema.Type<typeof PVForSongContractSchema>

export const PVForSongContractPartialFindResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(PVForSongContractSchema))),
    term: Schema.optionalKey(Schema.NullOr(Schema.String)),
    totalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['items', 'term', 'totalCount'].includes(key)),
  ),
)

export type PVForSongContractPartialFindResult = Schema.Schema.Type<
  typeof PVForSongContractPartialFindResultSchema
>

export const PurchaseStatusesSchema = Schema.Literals([
  'Nothing',
  'Wishlisted',
  'Ordered',
  'Owned',
  'All',
])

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['date', 'rating', 'song', 'user'].includes(key)),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['items', 'term', 'totalCount'].includes(key)),
  ),
)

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
])

export type RatedSongForUserSortRule = Schema.Schema.Type<typeof RatedSongForUserSortRuleSchema>

export const RelatedSongsContractSchema = Schema.StructWithRest(
  Schema.Struct({
    artistMatches: Schema.optionalKey(Schema.NullOr(Schema.Array(SongForApiContractSchema))),
    likeMatches: Schema.optionalKey(Schema.NullOr(Schema.Array(SongForApiContractSchema))),
    tagMatches: Schema.optionalKey(Schema.NullOr(Schema.Array(SongForApiContractSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['artistMatches', 'likeMatches', 'tagMatches'].includes(key)),
  ),
)

export type RelatedSongsContract = Schema.Schema.Type<typeof RelatedSongsContractSchema>

export const ReleaseEventForApiContractPartialFindResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(ReleaseEventForApiContractSchema))),
    term: Schema.optionalKey(Schema.NullOr(Schema.String)),
    totalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['items', 'term', 'totalCount'].includes(key)),
  ),
)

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
])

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
).check(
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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['items', 'term', 'totalCount'].includes(key)),
  ),
)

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
).check(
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
])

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['items', 'term', 'totalCount'].includes(key)),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['notes', 'order', 'song', 'songInListId'].includes(key)),
  ),
)

export type SongInListEditContract = Schema.Schema.Type<typeof SongInListEditContractSchema>

export const SongInListForApiContractSchema = Schema.StructWithRest(
  Schema.Struct({
    notes: Schema.optionalKey(Schema.NullOr(Schema.String)),
    order: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    song: Schema.optionalKey(SongForApiContractSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['notes', 'order', 'song'].includes(key)),
  ),
)

export type SongInListForApiContract = Schema.Schema.Type<typeof SongInListForApiContractSchema>

export const SongInListForApiContractPartialFindResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(SongInListForApiContractSchema))),
    term: Schema.optionalKey(Schema.NullOr(Schema.String)),
    totalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['items', 'term', 'totalCount'].includes(key)),
  ),
)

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
).check(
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

export type SongListForApiContract = Schema.Schema.Type<typeof SongListForApiContractSchema>

export const SongListForApiContractPartialFindResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(SongListForApiContractSchema))),
    term: Schema.optionalKey(Schema.NullOr(Schema.String)),
    totalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['items', 'term', 'totalCount'].includes(key)),
  ),
)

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
).check(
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

export type SongListForEditForApiContract = Schema.Schema.Type<
  typeof SongListForEditForApiContractSchema
>

export const SongListOptionalFieldsSchema = Schema.Literals([
  'None',
  'Description',
  'Events',
  'MainPicture',
  'Tags',
])

export type SongListOptionalFields = Schema.Schema.Type<typeof SongListOptionalFieldsSchema>

export const SongListSortRuleSchema = Schema.Literals(['None', 'Name', 'Date', 'CreateDate'])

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
])

export type SongOptionalFields = Schema.Schema.Type<typeof SongOptionalFieldsSchema>

export const SongRatingContractSchema = Schema.StructWithRest(
  Schema.Struct({ rating: Schema.optionalKey(SongVoteRatingSchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['rating'].includes(key))))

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
])

export type SongSortRule = Schema.Schema.Type<typeof SongSortRuleSchema>

export const SongVocalistSelectionSchema = Schema.Literals(['Nothing', 'Vocaloid', 'UTAU', 'Other'])

export type SongVocalistSelection = Schema.Schema.Type<typeof SongVocalistSelectionSchema>

export const SortDirectionSchema = Schema.Literals(['Ascending', 'Descending'])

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
).check(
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

export type TagForApiContract = Schema.Schema.Type<typeof TagForApiContractSchema>

export const TagForApiContractPartialFindResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(TagForApiContractSchema))),
    term: Schema.optionalKey(Schema.NullOr(Schema.String)),
    totalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['items', 'term', 'totalCount'].includes(key)),
  ),
)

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
])

export type TagOptionalFields = Schema.Schema.Type<typeof TagOptionalFieldsSchema>

export const TagReportTypeSchema = Schema.Literals([
  'InvalidInfo',
  'Duplicate',
  'Inappropriate',
  'Other',
])

export type TagReportType = Schema.Schema.Type<typeof TagReportTypeSchema>

export const TagSortRuleSchema = Schema.Literals(['Nothing', 'Name', 'AdditionDate', 'UsageCount'])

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
])

export type TagTargetTypes = Schema.Schema.Type<typeof TagTargetTypesSchema>

export const TopSongsDateFilterTypeSchema = Schema.Literals([
  'CreateDate',
  'PublishDate',
  'Popularity',
])

export type TopSongsDateFilterType = Schema.Schema.Type<typeof TopSongsDateFilterTypeSchema>

export const UserEventRelationshipTypeSchema = Schema.Literals(['Interested', 'Attending'])

export type UserEventRelationshipType = Schema.Schema.Type<typeof UserEventRelationshipTypeSchema>

export const UserForApiContractPartialFindResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(UserForApiContractSchema))),
    term: Schema.optionalKey(Schema.NullOr(Schema.String)),
    totalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['items', 'term', 'totalCount'].includes(key)),
  ),
)

export type UserForApiContractPartialFindResult = Schema.Schema.Type<
  typeof UserForApiContractPartialFindResultSchema
>

export const UserInboxTypeSchema = Schema.Literals(['Nothing', 'Received', 'Sent', 'Notifications'])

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
).check(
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

export type UserMessageContract = Schema.Schema.Type<typeof UserMessageContractSchema>

export const UserMessageContractPartialFindResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(UserMessageContractSchema))),
    term: Schema.optionalKey(Schema.NullOr(Schema.String)),
    totalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['items', 'term', 'totalCount'].includes(key)),
  ),
)

export type UserMessageContractPartialFindResult = Schema.Schema.Type<
  typeof UserMessageContractPartialFindResultSchema
>

export const UserOptionalFieldsSchema = Schema.Literals([
  'None',
  'KnownLanguages',
  'MainPicture',
  'OldUsernames',
])

export type UserOptionalFields = Schema.Schema.Type<typeof UserOptionalFieldsSchema>

export const UserSortRuleSchema = Schema.Literals(['RegisterDate', 'Name', 'Group'])

export type UserSortRule = Schema.Schema.Type<typeof UserSortRuleSchema>

export const VenueForApiContractPartialFindResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(VenueForApiContractSchema))),
    term: Schema.optionalKey(Schema.NullOr(Schema.String)),
    totalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['items', 'term', 'totalCount'].includes(key)),
  ),
)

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
])

export type VenueOptionalFields = Schema.Schema.Type<typeof VenueOptionalFieldsSchema>

export const VenueReportTypeSchema = Schema.Literals([
  'InvalidInfo',
  'Duplicate',
  'Inappropriate',
  'Other',
])

export type VenueReportType = Schema.Schema.Type<typeof VenueReportTypeSchema>

export const VenueSortRuleSchema = Schema.Literals(['None', 'Name', 'Distance'])

export type VenueSortRule = Schema.Schema.Type<typeof VenueSortRuleSchema>

export const getApiActivityEntriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      before: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      since: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      userId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      editEvent: Schema.optionalKey(EntryEditEventSchema),
      entryType: Schema.optionalKey(EntryTypeSchema),
      maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      getTotalCount: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      fields: Schema.optionalKey(ActivityEntryOptionalFieldsSchema),
      entryFields: Schema.optionalKey(EntryOptionalFieldsSchema),
      lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
      sortRule: Schema.optionalKey(ActivityEntrySortRuleSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(ActivityEntryForApiContractPartialFindResultSchema),
})

export const getApiAlbumsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      discTypes: Schema.optionalKey(DiscTypeSchema),
      'tagName[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'tagId[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ),
      ),
      childTags: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      'artistId[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ),
      ),
      artistParticipationStatus: Schema.optionalKey(ArtistAlbumParticipationStatusSchema),
      childVoicebanks: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      includeMembers: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      barcode: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(EntryStatusSchema),
      releaseDateAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      releaseDateBefore: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      advancedFilters: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  filterType: Schema.optionalKey(AdvancedFilterTypeSchema),
                  negate: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    ).pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    ),
                  ),
                  param: Schema.optionalKey(Schema.NullOr(Schema.String)),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['filterType', 'negate', 'param'].includes(key),
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      getTotalCount: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      sort: Schema.optionalKey(AlbumSortRuleSchema),
      preferAccurateMatches: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      deleted: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      nameMatchMode: Schema.optionalKey(NameMatchModeSchema),
      fields: Schema.optionalKey(AlbumOptionalFieldsSchema),
      lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(AlbumForApiContractPartialFindResultSchema),
})

export const postApiAlbumsCommentsCommentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      commentId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  json: Schema.toStandardSchemaV1(CommentForApiContractSchema),
})

export const deleteApiAlbumsCommentsCommentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      commentId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getApiAlbumsNamesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      nameMatchMode: Schema.optionalKey(NameMatchModeSchema),
      maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getApiAlbumsNewHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      languagePreference: Schema.optionalKey(ContentLanguagePreferenceSchema),
      fields: Schema.optionalKey(AlbumOptionalFieldsSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AlbumForApiContractSchema)),
})

export const getApiAlbumsTopHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ignoreIds[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ),
      ),
      languagePreference: Schema.optionalKey(ContentLanguagePreferenceSchema),
      fields: Schema.optionalKey(AlbumOptionalFieldsSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AlbumForApiContractSchema)),
})

export const getApiAlbumsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(AlbumOptionalFieldsSchema),
      songFields: Schema.optionalKey(SongOptionalFieldsSchema),
      lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(AlbumForApiContractSchema),
})

export const deleteApiAlbumsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      notes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
    }),
  ),
})

export const getApiAlbumsIdCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CommentForApiContractSchema)),
})

export const postApiAlbumsIdCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  json: Schema.toStandardSchemaV1(CommentForApiContractSchema),
  response: Schema.toStandardSchemaV1(CommentForApiContractSchema),
})

export const getApiAlbumsIdReviewsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ languageCode: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AlbumReviewContractSchema)),
})

export const postApiAlbumsIdReviewsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  json: Schema.toStandardSchemaV1(AlbumReviewContractSchema),
  response: Schema.toStandardSchemaV1(AlbumReviewContractSchema),
})

export const deleteApiAlbumsIdReviewsReviewIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      reviewId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      id: Schema.String,
    }),
  ),
})

export const getApiAlbumsIdTracksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(SongOptionalFieldsSchema),
      lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SongInAlbumForApiContractSchema)),
})

export const getApiAlbumsIdTracksFieldsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'field[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      discNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Record(Schema.String, Schema.String))),
})

export const getApiAlbumsIdUserCollectionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ languagePreference: Schema.optionalKey(ContentLanguagePreferenceSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AlbumForUserForApiContractSchema)),
})

export const getApiArtistsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      artistTypes: Schema.optionalKey(Schema.String),
      allowBaseVoicebanks: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      'tagName[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'tagId[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ),
      ),
      childTags: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      followedByUserId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      status: Schema.optionalKey(EntryStatusSchema),
      advancedFilters: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  filterType: Schema.optionalKey(AdvancedFilterTypeSchema),
                  negate: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    ).pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    ),
                  ),
                  param: Schema.optionalKey(Schema.NullOr(Schema.String)),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['filterType', 'negate', 'param'].includes(key),
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      getTotalCount: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      sort: Schema.optionalKey(ArtistSortRuleSchema),
      preferAccurateMatches: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      nameMatchMode: Schema.optionalKey(NameMatchModeSchema),
      fields: Schema.optionalKey(ArtistOptionalFieldsSchema),
      lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(ArtistForApiContractPartialFindResultSchema),
})

export const postApiArtistsCommentsCommentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      commentId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  json: Schema.toStandardSchemaV1(CommentForApiContractSchema),
})

export const deleteApiArtistsCommentsCommentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      commentId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getApiArtistsNamesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      nameMatchMode: Schema.optionalKey(NameMatchModeSchema),
      maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getApiArtistsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(ArtistOptionalFieldsSchema),
      relations: Schema.optionalKey(ArtistRelationsFieldsSchema),
      lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(ArtistForApiContractSchema),
})

export const deleteApiArtistsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      notes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
    }),
  ),
})

export const getApiArtistsIdCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CommentForApiContractSchema)),
})

export const postApiArtistsIdCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  json: Schema.toStandardSchemaV1(CommentForApiContractSchema),
  response: Schema.toStandardSchemaV1(CommentForApiContractSchema),
})

export const getApiCommentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      before: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      since: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      userId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      entryType: Schema.optionalKey(EntryTypeSchema),
      maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      getTotalCount: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      fields: Schema.optionalKey(CommentOptionalFieldsSchema),
      entryFields: Schema.optionalKey(EntryOptionalFieldsSchema),
      lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
      sortRule: Schema.optionalKey(CommentSortRuleSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommentForApiContractPartialFindResultSchema),
})

export const getApiCommentsEntryTypeCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ entryType: EntryTypeSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      entryId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommentForApiContractPartialFindResultSchema),
})

export const postApiCommentsEntryTypeCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ entryType: EntryTypeSchema })),
  json: Schema.toStandardSchemaV1(CommentForApiContractSchema),
  response: Schema.toStandardSchemaV1(CommentForApiContractSchema),
})

export const postApiCommentsEntryTypeCommentsCommentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      entryType: EntryTypeSchema,
      commentId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  json: Schema.toStandardSchemaV1(CommentForApiContractSchema),
})

export const deleteApiCommentsEntryTypeCommentsCommentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      entryType: EntryTypeSchema,
      commentId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const postApiDiscussionsCommentsCommentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      commentId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  json: Schema.toStandardSchemaV1(CommentForApiContractSchema),
})

export const deleteApiDiscussionsCommentsCommentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      commentId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getApiDiscussionsFoldersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ fields: Schema.optionalKey(DiscussionFolderOptionalFieldsSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(DiscussionFolderContractSchema)),
})

export const postApiDiscussionsFoldersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DiscussionFolderContractSchema),
  response: Schema.toStandardSchemaV1(DiscussionFolderContractSchema),
})

export const getApiDiscussionsFoldersFolderIdTopicsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      folderId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ fields: Schema.optionalKey(DiscussionTopicOptionalFieldsSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(DiscussionTopicContractSchema)),
})

export const postApiDiscussionsFoldersFolderIdTopicsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      folderId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  json: Schema.toStandardSchemaV1(DiscussionTopicContractSchema),
  response: Schema.toStandardSchemaV1(DiscussionTopicContractSchema),
})

export const getApiDiscussionsTopicsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      folderId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      getTotalCount: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      sort: Schema.optionalKey(DiscussionTopicSortRuleSchema),
      fields: Schema.optionalKey(DiscussionTopicOptionalFieldsSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(DiscussionTopicContractPartialFindResultSchema),
})

export const getApiDiscussionsTopicsTopicIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      topicId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ fields: Schema.optionalKey(DiscussionTopicOptionalFieldsSchema) }),
  ),
  response: Schema.toStandardSchemaV1(DiscussionTopicContractSchema),
})

export const postApiDiscussionsTopicsTopicIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      topicId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  json: Schema.toStandardSchemaV1(DiscussionTopicContractSchema),
})

export const deleteApiDiscussionsTopicsTopicIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      topicId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const postApiDiscussionsTopicsTopicIdCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      topicId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  json: Schema.toStandardSchemaV1(CommentForApiContractSchema),
  response: Schema.toStandardSchemaV1(CommentForApiContractSchema),
})

export const getApiEntriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      'tagName[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'tagId[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ),
      ),
      childTags: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      entryTypes: Schema.optionalKey(EntryTypesSchema),
      status: Schema.optionalKey(EntryStatusSchema),
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      getTotalCount: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      sort: Schema.optionalKey(EntrySortRuleSchema),
      nameMatchMode: Schema.optionalKey(NameMatchModeSchema),
      fields: Schema.optionalKey(EntryOptionalFieldsSchema),
      lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(EntryForApiContractPartialFindResultSchema),
})

export const getApiEntriesNamesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      nameMatchMode: Schema.optionalKey(NameMatchModeSchema),
      maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getApiEntryTypesEntryTypeSubTypeTagHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ entryType: EntryTypeSchema, subType: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ fields: Schema.optionalKey(TagOptionalFieldsSchema) }),
  ),
  response: Schema.toStandardSchemaV1(TagForApiContractSchema),
})

export const getApiPvsForSongsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      author: Schema.optionalKey(Schema.String),
      service: Schema.optionalKey(PVServiceSchema),
      maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      getTotalCount: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(PVForSongContractPartialFindResultSchema),
})

export const getApiReleaseEventSeriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      fields: Schema.optionalKey(ReleaseEventSeriesOptionalFieldsSchema),
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      getTotalCount: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      nameMatchMode: Schema.optionalKey(NameMatchModeSchema),
      lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(ReleaseEventSeriesForApiContractPartialFindResultSchema),
})

export const getApiReleaseEventSeriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(ReleaseEventSeriesOptionalFieldsSchema),
      lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(ReleaseEventSeriesForApiContractSchema),
})

export const deleteApiReleaseEventSeriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      notes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      hardDelete: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const getApiReleaseEventSeriesIdForEditHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ReleaseEventSeriesForEditForApiContractSchema),
})

export const getApiReleaseEventsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      nameMatchMode: Schema.optionalKey(NameMatchModeSchema),
      seriesId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      afterDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      beforeDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      category: Schema.optionalKey(EventCategorySchema),
      userCollectionId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      'tagId[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ),
      ),
      childTags: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      'artistId[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ),
      ),
      childVoicebanks: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      includeMembers: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      status: Schema.optionalKey(EntryStatusSchema),
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      getTotalCount: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      sort: Schema.optionalKey(EventSortRuleSchema),
      fields: Schema.optionalKey(ReleaseEventOptionalFieldsSchema),
      lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
      sortDirection: Schema.optionalKey(SortDirectionSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(ReleaseEventForApiContractPartialFindResultSchema),
})

export const getApiReleaseEventsNamesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getApiReleaseEventsEventIdAlbumsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      eventId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(AlbumOptionalFieldsSchema),
      lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AlbumForApiContractSchema)),
})

export const getApiReleaseEventsEventIdPublishedSongsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      eventId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(SongOptionalFieldsSchema),
      lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SongForApiContractSchema)),
})

export const postApiReleaseEventsEventIdReportsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      eventId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      reportType: Schema.optionalKey(EventReportTypeSchema),
      notes: Schema.optionalKey(Schema.String),
      versionNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
})

export const getApiReleaseEventsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(ReleaseEventOptionalFieldsSchema),
      lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(ReleaseEventForApiContractSchema),
})

export const deleteApiReleaseEventsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      notes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      hardDelete: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const getApiResourcesCultureCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ cultureCode: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'setNames[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Record(Schema.String, Schema.Record(Schema.String, Schema.String)),
  ),
})

export const postApiSongListsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SongListForEditForApiContractSchema),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const postApiSongListsCommentsCommentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      commentId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  json: Schema.toStandardSchemaV1(CommentForApiContractSchema),
})

export const deleteApiSongListsCommentsCommentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      commentId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getApiSongListsFeaturedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      'tagId[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ),
      ),
      childTags: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      nameMatchMode: Schema.optionalKey(NameMatchModeSchema),
      featuredCategory: Schema.optionalKey(SongListFeaturedCategorySchema),
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      getTotalCount: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      sort: Schema.optionalKey(SongListSortRuleSchema),
      fields: Schema.optionalKey(SongListOptionalFieldsSchema),
      lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(SongListForApiContractPartialFindResultSchema),
})

export const getApiSongListsFeaturedNamesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      nameMatchMode: Schema.optionalKey(NameMatchModeSchema),
      featuredCategory: Schema.optionalKey(SongListFeaturedCategorySchema),
      maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const deleteApiSongListsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      notes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      hardDelete: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const getApiSongListsListIdCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      listId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommentForApiContractPartialFindResultSchema),
})

export const postApiSongListsListIdCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      listId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  json: Schema.toStandardSchemaV1(CommentForApiContractSchema),
  response: Schema.toStandardSchemaV1(CommentForApiContractSchema),
})

export const getApiSongListsListIdSongsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      listId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      songTypes: Schema.optionalKey(Schema.String),
      pvServices: Schema.optionalKey(PVServicesSchema),
      'tagId[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ),
      ),
      'artistId[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ),
      ),
      childVoicebanks: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      advancedFilters: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  filterType: Schema.optionalKey(AdvancedFilterTypeSchema),
                  negate: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    ).pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    ),
                  ),
                  param: Schema.optionalKey(Schema.NullOr(Schema.String)),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['filterType', 'negate', 'param'].includes(key),
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      getTotalCount: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      sort: Schema.optionalKey(SongSortRuleSchema),
      nameMatchMode: Schema.optionalKey(NameMatchModeSchema),
      fields: Schema.optionalKey(SongOptionalFieldsSchema),
      lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(SongInListForApiContractPartialFindResultSchema),
})

export const getApiSongsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      songTypes: Schema.optionalKey(Schema.String),
      afterDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      beforeDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      'tagName[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'tagId[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ),
      ),
      childTags: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      unifyTypesAndTags: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      'artistId[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ),
      ),
      artistParticipationStatus: Schema.optionalKey(ArtistAlbumParticipationStatusSchema),
      childVoicebanks: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      includeMembers: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      onlyWithPvs: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      pvServices: Schema.optionalKey(PVServicesSchema),
      since: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      minScore: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      userCollectionId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      releaseEventId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      parentSongId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      status: Schema.optionalKey(EntryStatusSchema),
      advancedFilters: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  filterType: Schema.optionalKey(AdvancedFilterTypeSchema),
                  negate: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    ).pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    ),
                  ),
                  param: Schema.optionalKey(Schema.NullOr(Schema.String)),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['filterType', 'negate', 'param'].includes(key),
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      getTotalCount: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      sort: Schema.optionalKey(SongSortRuleSchema),
      preferAccurateMatches: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      nameMatchMode: Schema.optionalKey(NameMatchModeSchema),
      fields: Schema.optionalKey(SongOptionalFieldsSchema),
      lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
      minMilliBpm: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      maxMilliBpm: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      minLength: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      maxLength: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SongForApiContractPartialFindResultSchema),
})

export const getApiSongsByPvHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pvService: Schema.optionalKey(PVServiceSchema),
      pvId: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(SongOptionalFieldsSchema),
      lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(SongForApiContractSchema),
})

export const postApiSongsCommentsCommentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      commentId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  json: Schema.toStandardSchemaV1(CommentForApiContractSchema),
})

export const deleteApiSongsCommentsCommentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      commentId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getApiSongsHighlightedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      languagePreference: Schema.optionalKey(ContentLanguagePreferenceSchema),
      fields: Schema.optionalKey(SongOptionalFieldsSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SongForApiContractSchema)),
})

export const getApiSongsLyricsLyricsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      lyricsId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(LyricsForSongContractSchema),
})

export const getApiSongsNamesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      nameMatchMode: Schema.optionalKey(NameMatchModeSchema),
      maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getApiSongsTopRatedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      durationHours: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      startDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      filterBy: Schema.optionalKey(TopSongsDateFilterTypeSchema),
      vocalist: Schema.optionalKey(SongVocalistSelectionSchema),
      maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
      fields: Schema.optionalKey(SongOptionalFieldsSchema),
      languagePreference: Schema.optionalKey(ContentLanguagePreferenceSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SongForApiContractSchema)),
})

export const getApiSongsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(SongOptionalFieldsSchema),
      lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(SongForApiContractSchema),
})

export const deleteApiSongsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      notes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
    }),
  ),
})

export const getApiSongsIdCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CommentForApiContractSchema)),
})

export const postApiSongsIdCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  json: Schema.toStandardSchemaV1(CommentForApiContractSchema),
  response: Schema.toStandardSchemaV1(CommentForApiContractSchema),
})

export const getApiSongsIdDerivedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(SongOptionalFieldsSchema),
      lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SongForApiContractSchema)),
})

export const getApiSongsIdRatingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      userFields: Schema.optionalKey(UserOptionalFieldsSchema),
      lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RatedSongForUserForApiContractSchema)),
})

export const postApiSongsIdRatingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  json: Schema.toStandardSchemaV1(SongRatingContractSchema),
})

export const getApiSongsIdRelatedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(SongOptionalFieldsSchema),
      lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(RelatedSongsContractSchema),
})

export const getApiTagsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      allowChildren: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      categoryName: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      getTotalCount: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      nameMatchMode: Schema.optionalKey(NameMatchModeSchema),
      sort: Schema.optionalKey(TagSortRuleSchema),
      preferAccurateMatches: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      fields: Schema.optionalKey(TagOptionalFieldsSchema),
      lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
      target: Schema.optionalKey(TagTargetTypesSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(TagForApiContractPartialFindResultSchema),
})

export const postApiTagsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(TagBaseContractSchema),
})

export const getApiTagsByNameNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(TagOptionalFieldsSchema),
      lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(TagForApiContractSchema),
})

export const getApiTagsCategoryNamesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      nameMatchMode: Schema.optionalKey(NameMatchModeSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const postApiTagsCommentsCommentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      commentId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  json: Schema.toStandardSchemaV1(CommentForApiContractSchema),
})

export const deleteApiTagsCommentsCommentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      commentId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getApiTagsNamesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      allowAliases: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getApiTagsTopHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      categoryName: Schema.optionalKey(Schema.String),
      entryType: Schema.optionalKey(EntryTypeSchema),
      maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TagBaseContractSchema)),
})

export const getApiTagsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(TagOptionalFieldsSchema),
      lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(TagForApiContractSchema),
})

export const deleteApiTagsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      notes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      hardDelete: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const getApiTagsTagIdChildrenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tagId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(TagOptionalFieldsSchema),
      lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TagForApiContractSchema)),
})

export const getApiTagsTagIdCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tagId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommentForApiContractPartialFindResultSchema),
})

export const postApiTagsTagIdCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tagId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  json: Schema.toStandardSchemaV1(CommentForApiContractSchema),
  response: Schema.toStandardSchemaV1(CommentForApiContractSchema),
})

export const postApiTagsTagIdReportsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tagId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      reportType: Schema.optionalKey(TagReportTypeSchema),
      notes: Schema.optionalKey(Schema.String),
      versionNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
})

export const getApiUsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      groups: Schema.optionalKey(UserGroupIdSchema),
      joinDateAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      joinDateBefore: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      nameMatchMode: Schema.optionalKey(NameMatchModeSchema),
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      getTotalCount: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      sort: Schema.optionalKey(UserSortRuleSchema),
      includeDisabled: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      onlyVerified: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      knowsLanguage: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(UserOptionalFieldsSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserForApiContractPartialFindResultSchema),
})

export const getApiUsersCurrentHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ fields: Schema.optionalKey(UserOptionalFieldsSchema) }),
  ),
  response: Schema.toStandardSchemaV1(UserForApiContractSchema),
})

export const getApiUsersCurrentAlbumCollectionStatusesAlbumIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      albumId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(AlbumForUserForApiContractSchema),
})

export const postApiUsersCurrentAlbumsAlbumIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      albumId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      collectionStatus: Schema.optionalKey(PurchaseStatusSchema),
      mediaType: Schema.optionalKey(MediaTypeSchema),
      rating: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getApiUsersCurrentFollowedArtistsArtistIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      artistId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ArtistForUserForApiContractSchema),
})

export const postApiUsersCurrentFollowedTagsTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tagId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const deleteApiUsersCurrentFollowedTagsTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tagId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getApiUsersCurrentRatedSongsSongIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      songId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(SongVoteRatingSchema),
})

export const postApiUsersCurrentRefreshEntryEditHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      entryType: Schema.optionalKey(EntryTypeSchema),
      entryId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EntryEditDataContractSchema),
})

export const postApiUsersCurrentSongTagsSongIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      songId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getApiUsersMessagesMessageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      messageId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserMessageContractSchema),
})

export const getApiUsersNamesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      nameMatchMode: Schema.optionalKey(NameMatchModeSchema),
      maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      includeDisabled: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const postApiUsersProfileCommentsCommentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      commentId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  json: Schema.toStandardSchemaV1(CommentForApiContractSchema),
})

export const deleteApiUsersProfileCommentsCommentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      commentId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getApiUsersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ fields: Schema.optionalKey(UserOptionalFieldsSchema) }),
  ),
  response: Schema.toStandardSchemaV1(UserForApiContractSchema),
})

export const getApiUsersIdAlbumCollectionStatusesAlbumIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      albumId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(AlbumForUserForApiContractSchema),
})

export const getApiUsersIdAlbumsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      tagId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      tag: Schema.optionalKey(Schema.String),
      artistId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      purchaseStatuses: Schema.optionalKey(PurchaseStatusesSchema),
      releaseEventId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      albumTypes: Schema.optionalKey(DiscTypeSchema),
      advancedFilters: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  filterType: Schema.optionalKey(AdvancedFilterTypeSchema),
                  negate: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    ).pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    ),
                  ),
                  param: Schema.optionalKey(Schema.NullOr(Schema.String)),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['filterType', 'negate', 'param'].includes(key),
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      getTotalCount: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      sort: Schema.optionalKey(AlbumSortRuleSchema),
      nameMatchMode: Schema.optionalKey(NameMatchModeSchema),
      fields: Schema.optionalKey(AlbumOptionalFieldsSchema),
      lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
      mediaType: Schema.optionalKey(MediaTypeSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(AlbumForUserForApiContractPartialFindResultSchema),
})

export const getApiUsersIdEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ relationshipType: Schema.optionalKey(UserEventRelationshipTypeSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ReleaseEventForApiContractSchema)),
})

export const getApiUsersIdFollowedArtistsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      'tagId[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ),
      ),
      artistType: Schema.optionalKey(ArtistTypeSchema),
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      getTotalCount: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      sort: Schema.optionalKey(ArtistSortRuleSchema),
      nameMatchMode: Schema.optionalKey(NameMatchModeSchema),
      fields: Schema.optionalKey(ArtistOptionalFieldsSchema),
      lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(ArtistForUserForApiContractPartialFindResultSchema),
})

export const getApiUsersIdFollowedArtistsArtistIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      artistId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ArtistForUserForApiContractSchema),
})

export const getApiUsersIdMessagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      inbox: Schema.optionalKey(UserInboxTypeSchema),
      unread: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      anotherUserId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      getTotalCount: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserMessageContractPartialFindResultSchema),
})

export const postApiUsersIdMessagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  json: Schema.toStandardSchemaV1(UserMessageContractSchema),
  response: Schema.toStandardSchemaV1(UserMessageContractSchema),
})

export const deleteApiUsersIdMessagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      messageId: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ),
      ),
    }),
  ),
})

export const getApiUsersIdProfileCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      getTotalCount: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommentForApiContractPartialFindResultSchema),
})

export const postApiUsersIdProfileCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  json: Schema.toStandardSchemaV1(CommentForApiContractSchema),
  response: Schema.toStandardSchemaV1(CommentForApiContractSchema),
})

export const getApiUsersIdRatedSongsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      tagName: Schema.optionalKey(Schema.String),
      'tagId[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ),
      ),
      'artistId[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ),
      ),
      childVoicebanks: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      artistGrouping: Schema.optionalKey(LogicalGroupingSchema),
      rating: Schema.optionalKey(SongVoteRatingSchema),
      songListId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      groupByRating: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      pvServices: Schema.optionalKey(PVServicesSchema),
      advancedFilters: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  filterType: Schema.optionalKey(AdvancedFilterTypeSchema),
                  negate: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    ).pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    ),
                  ),
                  param: Schema.optionalKey(Schema.NullOr(Schema.String)),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['filterType', 'negate', 'param'].includes(key),
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      getTotalCount: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      sort: Schema.optionalKey(RatedSongForUserSortRuleSchema),
      nameMatchMode: Schema.optionalKey(NameMatchModeSchema),
      fields: Schema.optionalKey(SongOptionalFieldsSchema),
      lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(RatedSongForUserForApiContractPartialFindResultSchema),
})

export const getApiUsersIdRatedSongsSongIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      songId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(SongVoteRatingSchema),
})

export const postApiUsersIdReportsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateReportModelSchema),
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const postApiUsersIdSettingsSettingNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      settingName: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.String),
})

export const getApiUsersIdSongListsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      'tagId[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ),
      ),
      childTags: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      nameMatchMode: Schema.optionalKey(NameMatchModeSchema),
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      getTotalCount: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      sort: Schema.optionalKey(SongListSortRuleSchema),
      fields: Schema.optionalKey(SongListOptionalFieldsSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(SongListForApiContractPartialFindResultSchema),
})

export const getApiVenuesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      fields: Schema.optionalKey(VenueOptionalFieldsSchema),
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      getTotalCount: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      nameMatchMode: Schema.optionalKey(NameMatchModeSchema),
      lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
      sortRule: Schema.optionalKey(VenueSortRuleSchema),
      latitude: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      longitude: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      radius: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      distanceUnit: Schema.optionalKey(DistanceUnitSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(VenueForApiContractPartialFindResultSchema),
})

export const deleteApiVenuesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      notes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      hardDelete: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const postApiVenuesIdReportsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      reportType: Schema.optionalKey(VenueReportTypeSchema),
      notes: Schema.optionalKey(Schema.String),
      versionNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
})
