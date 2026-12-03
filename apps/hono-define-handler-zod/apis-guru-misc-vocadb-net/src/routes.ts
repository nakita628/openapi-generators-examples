import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const UserGroupIdSchema = z.enum([
  'Nothing',
  'Limited',
  'Regular',
  'Trusted',
  'Moderator',
  'Admin',
])

export type UserGroupId = z.infer<typeof UserGroupIdSchema>

export const UserLanguageProficiencySchema = z.enum([
  'Nothing',
  'Basics',
  'Intermediate',
  'Advanced',
  'Native',
])

export type UserLanguageProficiency = z.infer<typeof UserLanguageProficiencySchema>

export const UserKnownLanguageContractSchema = z.strictObject({
  cultureCode: z.string().nullable().exactOptional(),
  proficiency: UserLanguageProficiencySchema.exactOptional(),
})

export type UserKnownLanguageContract = z.infer<typeof UserKnownLanguageContractSchema>

export const EntryThumbForApiContractSchema = z.strictObject({
  mime: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  urlOriginal: z.string().nullable().exactOptional(),
  urlSmallThumb: z.string().nullable().exactOptional(),
  urlThumb: z.string().nullable().exactOptional(),
  urlTinyThumb: z.string().nullable().exactOptional(),
})

export type EntryThumbForApiContract = z.infer<typeof EntryThumbForApiContractSchema>

export const OldUsernameContractSchema = z.strictObject({
  date: z.iso.datetime({ offset: true }).exactOptional(),
  oldName: z.string().nullable().exactOptional(),
})

export type OldUsernameContract = z.infer<typeof OldUsernameContractSchema>

export const UserForApiContractSchema = z.strictObject({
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

export type UserForApiContract = z.infer<typeof UserForApiContractSchema>

export const EntryStatusSchema = z.enum(['Draft', 'Finished', 'Approved', 'Locked'])

export type EntryStatus = z.infer<typeof EntryStatusSchema>

export const ArchivedObjectVersionForApiContractSchema = z.strictObject({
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

export type ArchivedObjectVersionForApiContract = z.infer<
  typeof ArchivedObjectVersionForApiContractSchema
>

export const EntryEditEventSchema = z.enum(['Created', 'Updated', 'Deleted', 'Restored'])

export type EntryEditEvent = z.infer<typeof EntryEditEventSchema>

export const ArtistTypeSchema = z.enum([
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

export type ArtistType = z.infer<typeof ArtistTypeSchema>

export const ContentLanguageSelectionSchema = z.enum([
  'Unspecified',
  'Japanese',
  'Romaji',
  'English',
])

export type ContentLanguageSelection = z.infer<typeof ContentLanguageSelectionSchema>

export const DiscTypeSchema = z.enum([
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

export type DiscType = z.infer<typeof DiscTypeSchema>

export const EntryTypeSchema = z.enum([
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

export type EntryType = z.infer<typeof EntryTypeSchema>

export const EventCategorySchema = z.enum([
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

export type EventCategory = z.infer<typeof EventCategorySchema>

export const LocalizedStringContractSchema = z.strictObject({
  language: ContentLanguageSelectionSchema.exactOptional(),
  value: z.string().nullable().exactOptional(),
})

export type LocalizedStringContract = z.infer<typeof LocalizedStringContractSchema>

export const PVExtendedMetadataSchema = z.strictObject({
  json: z.string().nullable().exactOptional(),
})

export type PVExtendedMetadata = z.infer<typeof PVExtendedMetadataSchema>

export const PVTypeSchema = z.enum(['Original', 'Reprint', 'Other'])

export type PVType = z.infer<typeof PVTypeSchema>

export const PVServiceSchema = z.enum([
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

export type PVService = z.infer<typeof PVServiceSchema>

export const PVContractSchema = z.strictObject({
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

export type PVContract = z.infer<typeof PVContractSchema>

export const SongListFeaturedCategorySchema = z.enum([
  'Nothing',
  'Concerts',
  'VocaloidRanking',
  'Pools',
  'Other',
])

export type SongListFeaturedCategory = z.infer<typeof SongListFeaturedCategorySchema>

export const SongTypeSchema = z.enum([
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

export type SongType = z.infer<typeof SongTypeSchema>

export const TagBaseContractSchema = z.strictObject({
  additionalNames: z.string().nullable().exactOptional(),
  categoryName: z.string().nullable().exactOptional(),
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
  urlSlug: z.string().nullable().exactOptional(),
})

export type TagBaseContract = z.infer<typeof TagBaseContractSchema>

export const TagUsageForApiContractSchema = z.strictObject({
  count: z.int32().exactOptional(),
  tag: TagBaseContractSchema.exactOptional(),
})

export type TagUsageForApiContract = z.infer<typeof TagUsageForApiContractSchema>

export const WebLinkCategorySchema = z.enum(['Official', 'Commercial', 'Reference', 'Other'])

export type WebLinkCategory = z.infer<typeof WebLinkCategorySchema>

export const ArchivedWebLinkContractSchema = z.strictObject({
  category: WebLinkCategorySchema.exactOptional(),
  description: z.string().nullable().exactOptional(),
  disabled: z.boolean().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type ArchivedWebLinkContract = z.infer<typeof ArchivedWebLinkContractSchema>

export const EntryForApiContractSchema = z.strictObject({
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

export type EntryForApiContract = z.infer<typeof EntryForApiContractSchema>

export const ActivityEntryForApiContractSchema = z.strictObject({
  archivedVersion: ArchivedObjectVersionForApiContractSchema.exactOptional(),
  author: UserForApiContractSchema.exactOptional(),
  createDate: z.iso.datetime({ offset: true }).exactOptional(),
  editEvent: EntryEditEventSchema.exactOptional(),
  entry: EntryForApiContractSchema.exactOptional(),
})

export type ActivityEntryForApiContract = z.infer<typeof ActivityEntryForApiContractSchema>

export const ActivityEntryForApiContractPartialFindResultSchema = z.strictObject({
  items: z.array(ActivityEntryForApiContractSchema).nullable().exactOptional(),
  term: z.string().nullable().exactOptional(),
  totalCount: z.int32().exactOptional(),
})

export type ActivityEntryForApiContractPartialFindResult = z.infer<
  typeof ActivityEntryForApiContractPartialFindResultSchema
>

export const ActivityEntryOptionalFieldsSchema = z.enum(['None', 'ArchivedVersion', 'Entry'])

export type ActivityEntryOptionalFields = z.infer<typeof ActivityEntryOptionalFieldsSchema>

export const ActivityEntrySortRuleSchema = z.enum(['CreateDateDescending', 'CreateDate'])

export type ActivityEntrySortRule = z.infer<typeof ActivityEntrySortRuleSchema>

export const AdvancedFilterTypeSchema = z.enum([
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

export type AdvancedFilterType = z.infer<typeof AdvancedFilterTypeSchema>

export const AdvancedSearchFilterParamsSchema = z.strictObject({
  filterType: AdvancedFilterTypeSchema.exactOptional(),
  negate: z.boolean().exactOptional(),
  param: z.string().nullable().exactOptional(),
})

export type AdvancedSearchFilterParams = z.infer<typeof AdvancedSearchFilterParamsSchema>

export const OptionalDateTimeContractSchema = z.strictObject({
  day: z.int32().nullable().exactOptional(),
  formatted: z.string().nullable().exactOptional(),
  isEmpty: z.boolean().exactOptional(),
  month: z.int32().nullable().exactOptional(),
  year: z.int32().nullable().exactOptional(),
})

export type OptionalDateTimeContract = z.infer<typeof OptionalDateTimeContractSchema>

export const ArtistContractSchema = z.strictObject({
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

export type ArtistContract = z.infer<typeof ArtistContractSchema>

export const ArtistEventRolesSchema = z.enum([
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

export type ArtistEventRoles = z.infer<typeof ArtistEventRolesSchema>

export const ArtistForEventContractSchema = z.strictObject({
  artist: ArtistContractSchema.exactOptional(),
  effectiveRoles: ArtistEventRolesSchema.exactOptional(),
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
  roles: ArtistEventRolesSchema.exactOptional(),
})

export type ArtistForEventContract = z.infer<typeof ArtistForEventContractSchema>

export const WebLinkContractSchema = z.strictObject({
  category: WebLinkCategorySchema.exactOptional(),
  description: z.string().nullable().exactOptional(),
  descriptionOrUrl: z.string().nullable().exactOptional(),
  disabled: z.boolean().exactOptional(),
  id: z.int32().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type WebLinkContract = z.infer<typeof WebLinkContractSchema>

export const ReleaseEventSeriesContractSchema = z.strictObject({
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

export type ReleaseEventSeriesContract = z.infer<typeof ReleaseEventSeriesContractSchema>

export const SongListBaseContractSchema = z.strictObject({
  featuredCategory: SongListFeaturedCategorySchema.exactOptional(),
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
})

export type SongListBaseContract = z.infer<typeof SongListBaseContractSchema>

export const OptionalGeoPointContractSchema = z.strictObject({
  formatted: z.string().nullable().exactOptional(),
  hasValue: z.boolean().exactOptional(),
  latitude: z.number().nullable().exactOptional(),
  longitude: z.number().nullable().exactOptional(),
})

export type OptionalGeoPointContract = z.infer<typeof OptionalGeoPointContractSchema>

export const VenueContractSchema = z.strictObject({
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

export type VenueContract = z.infer<typeof VenueContractSchema>

export const ReleaseEventContractSchema = z.strictObject({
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

export type ReleaseEventContract = z.infer<typeof ReleaseEventContractSchema>

export const WebLinkForApiContractSchema = z.strictObject({
  category: WebLinkCategorySchema.exactOptional(),
  description: z.string().nullable().exactOptional(),
  descriptionOrUrl: z.string().nullable().exactOptional(),
  disabled: z.boolean().exactOptional(),
  id: z.int32().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type WebLinkForApiContract = z.infer<typeof WebLinkForApiContractSchema>

export const VenueForApiContractSchema = z.strictObject({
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

export type VenueForApiContract = z.infer<typeof VenueForApiContractSchema>

export const ReleaseEventForApiContractSchema = z.strictObject({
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

export type ReleaseEventForApiContract = z.infer<typeof ReleaseEventForApiContractSchema>

export const AlbumContractSchema = z.strictObject({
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

export type AlbumContract = z.infer<typeof AlbumContractSchema>

export const DiscMediaTypeSchema = z.enum(['Audio', 'Video'])

export type DiscMediaType = z.infer<typeof DiscMediaTypeSchema>

export const AlbumDiscPropertiesContractSchema = z.strictObject({
  discNumber: z.int32().exactOptional(),
  id: z.int32().exactOptional(),
  mediaType: DiscMediaTypeSchema.exactOptional(),
  name: z.string().nullable().exactOptional(),
})

export type AlbumDiscPropertiesContract = z.infer<typeof AlbumDiscPropertiesContractSchema>

export const ArtistCategoriesSchema = z.enum([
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

export type ArtistCategories = z.infer<typeof ArtistCategoriesSchema>

export const ArtistRolesSchema = z.enum([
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

export type ArtistRoles = z.infer<typeof ArtistRolesSchema>

export const ArtistForAlbumForApiContractSchema = z.strictObject({
  artist: ArtistContractSchema.exactOptional(),
  categories: ArtistCategoriesSchema.exactOptional(),
  effectiveRoles: ArtistRolesSchema.exactOptional(),
  isSupport: z.boolean().exactOptional(),
  name: z.string().nullable().exactOptional(),
  roles: ArtistRolesSchema.exactOptional(),
})

export type ArtistForAlbumForApiContract = z.infer<typeof ArtistForAlbumForApiContractSchema>

export const AlbumIdentifierContractSchema = z.strictObject({
  value: z.string().nullable().exactOptional(),
})

export type AlbumIdentifierContract = z.infer<typeof AlbumIdentifierContractSchema>

export const SongVoteRatingSchema = z.enum(['Nothing', 'Dislike', 'Like', 'Favorite'])

export type SongVoteRating = z.infer<typeof SongVoteRatingSchema>

export const ArtistForSongContractSchema = z.strictObject({
  artist: ArtistContractSchema.exactOptional(),
  categories: ArtistCategoriesSchema.exactOptional(),
  effectiveRoles: ArtistRolesSchema.exactOptional(),
  id: z.int32().exactOptional(),
  isCustomName: z.boolean().exactOptional(),
  isSupport: z.boolean().exactOptional(),
  name: z.string().nullable().exactOptional(),
  roles: ArtistRolesSchema.exactOptional(),
})

export type ArtistForSongContract = z.infer<typeof ArtistForSongContractSchema>

export const TranslationTypeSchema = z.enum(['Original', 'Romanized', 'Translation'])

export type TranslationType = z.infer<typeof TranslationTypeSchema>

export const LyricsForSongContractSchema = z.strictObject({
  cultureCode: z.string().nullable().default('').exactOptional(),
  id: z.int32().exactOptional(),
  source: z.string().nullable().default('').exactOptional(),
  translationType: TranslationTypeSchema.exactOptional(),
  url: z.string().nullable().default('').exactOptional(),
  value: z.string().nullable().exactOptional(),
})

export type LyricsForSongContract = z.infer<typeof LyricsForSongContractSchema>

export const PVServicesSchema = z.enum([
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

export type PVServices = z.infer<typeof PVServicesSchema>

export const SongForApiContractSchema = z.strictObject({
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

export type SongForApiContract = z.infer<typeof SongForApiContractSchema>

export const SongInAlbumForApiContractSchema = z.strictObject({
  discNumber: z.int32().exactOptional(),
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
  rating: SongVoteRatingSchema.exactOptional(),
  song: SongForApiContractSchema.exactOptional(),
  trackNumber: z.int32().exactOptional(),
})

export type SongInAlbumForApiContract = z.infer<typeof SongInAlbumForApiContractSchema>

export const AlbumForApiContractSchema = z.strictObject({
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

export type AlbumForApiContract = z.infer<typeof AlbumForApiContractSchema>

export const AlbumForApiContractPartialFindResultSchema = z.strictObject({
  items: z.array(AlbumForApiContractSchema).nullable().exactOptional(),
  term: z.string().nullable().exactOptional(),
  totalCount: z.int32().exactOptional(),
})

export type AlbumForApiContractPartialFindResult = z.infer<
  typeof AlbumForApiContractPartialFindResultSchema
>

export const MediaTypeSchema = z.enum(['PhysicalDisc', 'DigitalDownload', 'Other'])

export type MediaType = z.infer<typeof MediaTypeSchema>

export const PurchaseStatusSchema = z.enum(['Nothing', 'Wishlisted', 'Ordered', 'Owned'])

export type PurchaseStatus = z.infer<typeof PurchaseStatusSchema>

export const AlbumForUserForApiContractSchema = z.strictObject({
  album: AlbumForApiContractSchema.exactOptional(),
  mediaType: MediaTypeSchema.exactOptional(),
  purchaseStatus: PurchaseStatusSchema.exactOptional(),
  rating: z.int32().exactOptional(),
  user: UserForApiContractSchema.exactOptional(),
})

export type AlbumForUserForApiContract = z.infer<typeof AlbumForUserForApiContractSchema>

export const AlbumForUserForApiContractPartialFindResultSchema = z.strictObject({
  items: z.array(AlbumForUserForApiContractSchema).nullable().exactOptional(),
  term: z.string().nullable().exactOptional(),
  totalCount: z.int32().exactOptional(),
})

export type AlbumForUserForApiContractPartialFindResult = z.infer<
  typeof AlbumForUserForApiContractPartialFindResultSchema
>

export const AlbumOptionalFieldsSchema = z.enum([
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

export type AlbumOptionalFields = z.infer<typeof AlbumOptionalFieldsSchema>

export const AlbumReviewContractSchema = z.strictObject({
  albumId: z.int32().exactOptional(),
  date: z.iso.datetime({ offset: true }).exactOptional(),
  id: z.int32().exactOptional(),
  languageCode: z.string().nullable().exactOptional(),
  text: z.string().nullable().exactOptional(),
  title: z.string().nullable().exactOptional(),
  user: UserForApiContractSchema.exactOptional(),
})

export type AlbumReviewContract = z.infer<typeof AlbumReviewContractSchema>

export const AlbumSortRuleSchema = z.enum([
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

export type AlbumSortRule = z.infer<typeof AlbumSortRuleSchema>

export const ArtistAlbumParticipationStatusSchema = z.enum([
  'Everything',
  'OnlyMainAlbums',
  'OnlyCollaborations',
])

export type ArtistAlbumParticipationStatus = z.infer<typeof ArtistAlbumParticipationStatusSchema>

export const ArtistLinkTypeSchema = z.enum([
  'CharacterDesigner',
  'Group',
  'Illustrator',
  'Manager',
  'VoiceProvider',
])

export type ArtistLinkType = z.infer<typeof ArtistLinkTypeSchema>

export const ArtistForArtistForApiContractSchema = z.strictObject({
  artist: ArtistContractSchema.exactOptional(),
  linkType: ArtistLinkTypeSchema.exactOptional(),
})

export type ArtistForArtistForApiContract = z.infer<typeof ArtistForArtistForApiContractSchema>

export const ArtistRelationsForApiSchema = z.strictObject({
  latestAlbums: z.array(AlbumForApiContractSchema).nullable().exactOptional(),
  latestEvents: z.array(ReleaseEventForApiContractSchema).nullable().exactOptional(),
  latestSongs: z.array(SongForApiContractSchema).nullable().exactOptional(),
  popularAlbums: z.array(AlbumForApiContractSchema).nullable().exactOptional(),
  popularSongs: z.array(SongForApiContractSchema).nullable().exactOptional(),
})

export type ArtistRelationsForApi = z.infer<typeof ArtistRelationsForApiSchema>

export const ArtistForApiContractSchema = z.strictObject({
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

export type ArtistForApiContract = z.infer<typeof ArtistForApiContractSchema>

export const ArtistForApiContractPartialFindResultSchema = z.strictObject({
  items: z.array(ArtistForApiContractSchema).nullable().exactOptional(),
  term: z.string().nullable().exactOptional(),
  totalCount: z.int32().exactOptional(),
})

export type ArtistForApiContractPartialFindResult = z.infer<
  typeof ArtistForApiContractPartialFindResultSchema
>

export const ArtistForUserForApiContractSchema = z.strictObject({
  artist: ArtistForApiContractSchema.exactOptional(),
  id: z.int32().exactOptional(),
})

export type ArtistForUserForApiContract = z.infer<typeof ArtistForUserForApiContractSchema>

export const ArtistForUserForApiContractPartialFindResultSchema = z.strictObject({
  items: z.array(ArtistForUserForApiContractSchema).nullable().exactOptional(),
  term: z.string().nullable().exactOptional(),
  totalCount: z.int32().exactOptional(),
})

export type ArtistForUserForApiContractPartialFindResult = z.infer<
  typeof ArtistForUserForApiContractPartialFindResultSchema
>

export const ArtistOptionalFieldsSchema = z.enum([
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

export type ArtistOptionalFields = z.infer<typeof ArtistOptionalFieldsSchema>

export const ArtistRelationsFieldsSchema = z.enum([
  'None',
  'LatestAlbums',
  'LatestEvents',
  'LatestSongs',
  'PopularAlbums',
  'PopularSongs',
  'All',
])

export type ArtistRelationsFields = z.infer<typeof ArtistRelationsFieldsSchema>

export const ArtistSortRuleSchema = z.enum([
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

export type ArtistSortRule = z.infer<typeof ArtistSortRuleSchema>

export const CommentForApiContractSchema = z.strictObject({
  author: UserForApiContractSchema.exactOptional(),
  authorName: z.string().nullable().exactOptional(),
  created: z.iso.datetime({ offset: true }).exactOptional(),
  entry: EntryForApiContractSchema.exactOptional(),
  id: z.int32().exactOptional(),
  message: z.string().nullable().exactOptional(),
})

export type CommentForApiContract = z.infer<typeof CommentForApiContractSchema>

export const CommentForApiContractPartialFindResultSchema = z.strictObject({
  items: z.array(CommentForApiContractSchema).nullable().exactOptional(),
  term: z.string().nullable().exactOptional(),
  totalCount: z.int32().exactOptional(),
})

export type CommentForApiContractPartialFindResult = z.infer<
  typeof CommentForApiContractPartialFindResultSchema
>

export const CommentOptionalFieldsSchema = z.enum(['None', 'Entry'])

export type CommentOptionalFields = z.infer<typeof CommentOptionalFieldsSchema>

export const CommentSortRuleSchema = z.enum(['CreateDateDescending', 'CreateDate'])

export type CommentSortRule = z.infer<typeof CommentSortRuleSchema>

export const ContentLanguagePreferenceSchema = z.enum(['Default', 'Japanese', 'Romaji', 'English'])

export type ContentLanguagePreference = z.infer<typeof ContentLanguagePreferenceSchema>

export const UserReportTypeSchema = z.enum([
  'MaliciousIP',
  'Spamming',
  'RemovePermissions',
  'Other',
])

export type UserReportType = z.infer<typeof UserReportTypeSchema>

export const CreateReportModelSchema = z.strictObject({
  reason: z.string().nullable().exactOptional(),
  reportType: UserReportTypeSchema.exactOptional(),
})

export type CreateReportModel = z.infer<typeof CreateReportModelSchema>

export const DiscussionFolderContractSchema = z.strictObject({
  description: z.string().nullable().exactOptional(),
  id: z.int32().exactOptional(),
  lastTopicAuthor: UserForApiContractSchema.exactOptional(),
  lastTopicDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  topicCount: z.int32().exactOptional(),
})

export type DiscussionFolderContract = z.infer<typeof DiscussionFolderContractSchema>

export const DiscussionFolderOptionalFieldsSchema = z.enum(['None', 'LastTopic', 'TopicCount'])

export type DiscussionFolderOptionalFields = z.infer<typeof DiscussionFolderOptionalFieldsSchema>

export const DiscussionTopicContractSchema = z.strictObject({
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

export type DiscussionTopicContract = z.infer<typeof DiscussionTopicContractSchema>

export const DiscussionTopicContractPartialFindResultSchema = z.strictObject({
  items: z.array(DiscussionTopicContractSchema).nullable().exactOptional(),
  term: z.string().nullable().exactOptional(),
  totalCount: z.int32().exactOptional(),
})

export type DiscussionTopicContractPartialFindResult = z.infer<
  typeof DiscussionTopicContractPartialFindResultSchema
>

export const DiscussionTopicOptionalFieldsSchema = z.enum([
  'None',
  'Comments',
  'CommentCount',
  'Content',
  'LastComment',
  'All',
])

export type DiscussionTopicOptionalFields = z.infer<typeof DiscussionTopicOptionalFieldsSchema>

export const DiscussionTopicSortRuleSchema = z.enum([
  'None',
  'Name',
  'DateCreated',
  'LastCommentDate',
])

export type DiscussionTopicSortRule = z.infer<typeof DiscussionTopicSortRuleSchema>

export const DistanceUnitSchema = z.enum(['Kilometers', 'Miles'])

export type DistanceUnit = z.infer<typeof DistanceUnitSchema>

export const EnglishTranslatedStringContractSchema = z.strictObject({
  english: z.string().nullable().exactOptional(),
  original: z.string().nullable().exactOptional(),
})

export type EnglishTranslatedStringContract = z.infer<typeof EnglishTranslatedStringContractSchema>

export const EntryEditDataContractSchema = z.strictObject({
  time: z.iso.datetime({ offset: true }).exactOptional(),
  userId: z.int32().exactOptional(),
  userName: z.string().nullable().exactOptional(),
})

export type EntryEditDataContract = z.infer<typeof EntryEditDataContractSchema>

export const EntryForApiContractPartialFindResultSchema = z.strictObject({
  items: z.array(EntryForApiContractSchema).nullable().exactOptional(),
  term: z.string().nullable().exactOptional(),
  totalCount: z.int32().exactOptional(),
})

export type EntryForApiContractPartialFindResult = z.infer<
  typeof EntryForApiContractPartialFindResultSchema
>

export const EntryOptionalFieldsSchema = z.enum([
  'None',
  'AdditionalNames',
  'Description',
  'MainPicture',
  'Names',
  'PVs',
  'Tags',
  'WebLinks',
])

export type EntryOptionalFields = z.infer<typeof EntryOptionalFieldsSchema>

export const EntrySortRuleSchema = z.enum(['None', 'Name', 'AdditionDate', 'ActivityDate'])

export type EntrySortRule = z.infer<typeof EntrySortRuleSchema>

export const EntryTypesSchema = z.enum([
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

export type EntryTypes = z.infer<typeof EntryTypesSchema>

export const EventReportTypeSchema = z.enum(['InvalidInfo', 'Duplicate', 'Inappropriate', 'Other'])

export type EventReportType = z.infer<typeof EventReportTypeSchema>

export const EventSortRuleSchema = z.enum([
  'None',
  'Name',
  'Date',
  'AdditionDate',
  'SeriesName',
  'VenueName',
])

export type EventSortRule = z.infer<typeof EventSortRuleSchema>

export const LocalizedStringWithIdContractSchema = z.strictObject({
  id: z.int32().exactOptional(),
  language: ContentLanguageSelectionSchema.exactOptional(),
  value: z.string().nullable().exactOptional(),
})

export type LocalizedStringWithIdContract = z.infer<typeof LocalizedStringWithIdContractSchema>

export const LogicalGroupingSchema = z.enum(['And', 'Or'])

export type LogicalGrouping = z.infer<typeof LogicalGroupingSchema>

export const NameMatchModeSchema = z.enum(['Auto', 'Partial', 'StartsWith', 'Exact', 'Words'])

export type NameMatchMode = z.infer<typeof NameMatchModeSchema>

export const SongContractSchema = z.strictObject({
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

export type SongContract = z.infer<typeof SongContractSchema>

export const PVForSongContractSchema = z.strictObject({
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

export type PVForSongContract = z.infer<typeof PVForSongContractSchema>

export const PVForSongContractPartialFindResultSchema = z.strictObject({
  items: z.array(PVForSongContractSchema).nullable().exactOptional(),
  term: z.string().nullable().exactOptional(),
  totalCount: z.int32().exactOptional(),
})

export type PVForSongContractPartialFindResult = z.infer<
  typeof PVForSongContractPartialFindResultSchema
>

export const PurchaseStatusesSchema = z.enum(['Nothing', 'Wishlisted', 'Ordered', 'Owned', 'All'])

export type PurchaseStatuses = z.infer<typeof PurchaseStatusesSchema>

export const RatedSongForUserForApiContractSchema = z.strictObject({
  date: z.iso.datetime({ offset: true }).exactOptional(),
  rating: SongVoteRatingSchema.exactOptional(),
  song: SongForApiContractSchema.exactOptional(),
  user: UserForApiContractSchema.exactOptional(),
})

export type RatedSongForUserForApiContract = z.infer<typeof RatedSongForUserForApiContractSchema>

export const RatedSongForUserForApiContractPartialFindResultSchema = z.strictObject({
  items: z.array(RatedSongForUserForApiContractSchema).nullable().exactOptional(),
  term: z.string().nullable().exactOptional(),
  totalCount: z.int32().exactOptional(),
})

export type RatedSongForUserForApiContractPartialFindResult = z.infer<
  typeof RatedSongForUserForApiContractPartialFindResultSchema
>

export const RatedSongForUserSortRuleSchema = z.enum([
  'None',
  'Name',
  'AdditionDate',
  'PublishDate',
  'FavoritedTimes',
  'RatingScore',
  'RatingDate',
])

export type RatedSongForUserSortRule = z.infer<typeof RatedSongForUserSortRuleSchema>

export const RelatedSongsContractSchema = z.strictObject({
  artistMatches: z.array(SongForApiContractSchema).nullable().exactOptional(),
  likeMatches: z.array(SongForApiContractSchema).nullable().exactOptional(),
  tagMatches: z.array(SongForApiContractSchema).nullable().exactOptional(),
})

export type RelatedSongsContract = z.infer<typeof RelatedSongsContractSchema>

export const ReleaseEventForApiContractPartialFindResultSchema = z.strictObject({
  items: z.array(ReleaseEventForApiContractSchema).nullable().exactOptional(),
  term: z.string().nullable().exactOptional(),
  totalCount: z.int32().exactOptional(),
})

export type ReleaseEventForApiContractPartialFindResult = z.infer<
  typeof ReleaseEventForApiContractPartialFindResultSchema
>

export const ReleaseEventOptionalFieldsSchema = z.enum([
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

export type ReleaseEventOptionalFields = z.infer<typeof ReleaseEventOptionalFieldsSchema>

export const ReleaseEventSeriesForApiContractSchema = z.strictObject({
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

export type ReleaseEventSeriesForApiContract = z.infer<
  typeof ReleaseEventSeriesForApiContractSchema
>

export const ReleaseEventSeriesForApiContractPartialFindResultSchema = z.strictObject({
  items: z.array(ReleaseEventSeriesForApiContractSchema).nullable().exactOptional(),
  term: z.string().nullable().exactOptional(),
  totalCount: z.int32().exactOptional(),
})

export type ReleaseEventSeriesForApiContractPartialFindResult = z.infer<
  typeof ReleaseEventSeriesForApiContractPartialFindResultSchema
>

export const ReleaseEventSeriesForEditForApiContractSchema = z.strictObject({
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

export type ReleaseEventSeriesForEditForApiContract = z.infer<
  typeof ReleaseEventSeriesForEditForApiContractSchema
>

export const ReleaseEventSeriesOptionalFieldsSchema = z.enum([
  'None',
  'AdditionalNames',
  'Description',
  'Events',
  'MainPicture',
  'Names',
  'WebLinks',
])

export type ReleaseEventSeriesOptionalFields = z.infer<
  typeof ReleaseEventSeriesOptionalFieldsSchema
>

export const SongForApiContractPartialFindResultSchema = z.strictObject({
  items: z.array(SongForApiContractSchema).nullable().exactOptional(),
  term: z.string().nullable().exactOptional(),
  totalCount: z.int32().exactOptional(),
})

export type SongForApiContractPartialFindResult = z.infer<
  typeof SongForApiContractPartialFindResultSchema
>

export const SongInListEditContractSchema = z.strictObject({
  notes: z.string().nullable().exactOptional(),
  order: z.int32().exactOptional(),
  song: SongForApiContractSchema.exactOptional(),
  songInListId: z.int32().exactOptional(),
})

export type SongInListEditContract = z.infer<typeof SongInListEditContractSchema>

export const SongInListForApiContractSchema = z.strictObject({
  notes: z.string().nullable().exactOptional(),
  order: z.int32().exactOptional(),
  song: SongForApiContractSchema.exactOptional(),
})

export type SongInListForApiContract = z.infer<typeof SongInListForApiContractSchema>

export const SongInListForApiContractPartialFindResultSchema = z.strictObject({
  items: z.array(SongInListForApiContractSchema).nullable().exactOptional(),
  term: z.string().nullable().exactOptional(),
  totalCount: z.int32().exactOptional(),
})

export type SongInListForApiContractPartialFindResult = z.infer<
  typeof SongInListForApiContractPartialFindResultSchema
>

export const SongListForApiContractSchema = z.strictObject({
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

export type SongListForApiContract = z.infer<typeof SongListForApiContractSchema>

export const SongListForApiContractPartialFindResultSchema = z.strictObject({
  items: z.array(SongListForApiContractSchema).nullable().exactOptional(),
  term: z.string().nullable().exactOptional(),
  totalCount: z.int32().exactOptional(),
})

export type SongListForApiContractPartialFindResult = z.infer<
  typeof SongListForApiContractPartialFindResultSchema
>

export const SongListForEditForApiContractSchema = z.strictObject({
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

export type SongListForEditForApiContract = z.infer<typeof SongListForEditForApiContractSchema>

export const SongListOptionalFieldsSchema = z.enum([
  'None',
  'Description',
  'Events',
  'MainPicture',
  'Tags',
])

export type SongListOptionalFields = z.infer<typeof SongListOptionalFieldsSchema>

export const SongListSortRuleSchema = z.enum(['None', 'Name', 'Date', 'CreateDate'])

export type SongListSortRule = z.infer<typeof SongListSortRuleSchema>

export const SongOptionalFieldsSchema = z.enum([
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

export type SongOptionalFields = z.infer<typeof SongOptionalFieldsSchema>

export const SongRatingContractSchema = z.strictObject({
  rating: SongVoteRatingSchema.exactOptional(),
})

export type SongRatingContract = z.infer<typeof SongRatingContractSchema>

export const SongSortRuleSchema = z.enum([
  'None',
  'Name',
  'AdditionDate',
  'PublishDate',
  'FavoritedTimes',
  'RatingScore',
  'TagUsageCount',
  'SongType',
])

export type SongSortRule = z.infer<typeof SongSortRuleSchema>

export const SongVocalistSelectionSchema = z.enum(['Nothing', 'Vocaloid', 'UTAU', 'Other'])

export type SongVocalistSelection = z.infer<typeof SongVocalistSelectionSchema>

export const SortDirectionSchema = z.enum(['Ascending', 'Descending'])

export type SortDirection = z.infer<typeof SortDirectionSchema>

export const TagForApiContractSchema = z.strictObject({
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

export type TagForApiContract = z.infer<typeof TagForApiContractSchema>

export const TagForApiContractPartialFindResultSchema = z.strictObject({
  items: z.array(TagForApiContractSchema).nullable().exactOptional(),
  term: z.string().nullable().exactOptional(),
  totalCount: z.int32().exactOptional(),
})

export type TagForApiContractPartialFindResult = z.infer<
  typeof TagForApiContractPartialFindResultSchema
>

export const TagOptionalFieldsSchema = z.enum([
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

export type TagOptionalFields = z.infer<typeof TagOptionalFieldsSchema>

export const TagReportTypeSchema = z.enum(['InvalidInfo', 'Duplicate', 'Inappropriate', 'Other'])

export type TagReportType = z.infer<typeof TagReportTypeSchema>

export const TagSortRuleSchema = z.enum(['Nothing', 'Name', 'AdditionDate', 'UsageCount'])

export type TagSortRule = z.infer<typeof TagSortRuleSchema>

export const TagTargetTypesSchema = z.enum([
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

export type TagTargetTypes = z.infer<typeof TagTargetTypesSchema>

export const TopSongsDateFilterTypeSchema = z.enum(['CreateDate', 'PublishDate', 'Popularity'])

export type TopSongsDateFilterType = z.infer<typeof TopSongsDateFilterTypeSchema>

export const UserEventRelationshipTypeSchema = z.enum(['Interested', 'Attending'])

export type UserEventRelationshipType = z.infer<typeof UserEventRelationshipTypeSchema>

export const UserForApiContractPartialFindResultSchema = z.strictObject({
  items: z.array(UserForApiContractSchema).nullable().exactOptional(),
  term: z.string().nullable().exactOptional(),
  totalCount: z.int32().exactOptional(),
})

export type UserForApiContractPartialFindResult = z.infer<
  typeof UserForApiContractPartialFindResultSchema
>

export const UserInboxTypeSchema = z.enum(['Nothing', 'Received', 'Sent', 'Notifications'])

export type UserInboxType = z.infer<typeof UserInboxTypeSchema>

export const UserMessageContractSchema = z.strictObject({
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

export type UserMessageContract = z.infer<typeof UserMessageContractSchema>

export const UserMessageContractPartialFindResultSchema = z.strictObject({
  items: z.array(UserMessageContractSchema).nullable().exactOptional(),
  term: z.string().nullable().exactOptional(),
  totalCount: z.int32().exactOptional(),
})

export type UserMessageContractPartialFindResult = z.infer<
  typeof UserMessageContractPartialFindResultSchema
>

export const UserOptionalFieldsSchema = z.enum([
  'None',
  'KnownLanguages',
  'MainPicture',
  'OldUsernames',
])

export type UserOptionalFields = z.infer<typeof UserOptionalFieldsSchema>

export const UserSortRuleSchema = z.enum(['RegisterDate', 'Name', 'Group'])

export type UserSortRule = z.infer<typeof UserSortRuleSchema>

export const VenueForApiContractPartialFindResultSchema = z.strictObject({
  items: z.array(VenueForApiContractSchema).nullable().exactOptional(),
  term: z.string().nullable().exactOptional(),
  totalCount: z.int32().exactOptional(),
})

export type VenueForApiContractPartialFindResult = z.infer<
  typeof VenueForApiContractPartialFindResultSchema
>

export const VenueOptionalFieldsSchema = z.enum([
  'None',
  'AdditionalNames',
  'Description',
  'Events',
  'Names',
  'WebLinks',
])

export type VenueOptionalFields = z.infer<typeof VenueOptionalFieldsSchema>

export const VenueReportTypeSchema = z.enum(['InvalidInfo', 'Duplicate', 'Inappropriate', 'Other'])

export type VenueReportType = z.infer<typeof VenueReportTypeSchema>

export const VenueSortRuleSchema = z.enum(['None', 'Name', 'Distance'])

export type VenueSortRule = z.infer<typeof VenueSortRuleSchema>

export const getApiActivityEntriesHandler = defineHandler({
  query: z.object({
    before: z.iso.datetime({ offset: true }).exactOptional(),
    since: z.iso.datetime({ offset: true }).exactOptional(),
    userId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    editEvent: EntryEditEventSchema.exactOptional(),
    entryType: EntryTypeSchema.exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
    getTotalCount: z.stringbool().default(false).exactOptional(),
    fields: ActivityEntryOptionalFieldsSchema.exactOptional(),
    entryFields: EntryOptionalFieldsSchema.exactOptional(),
    lang: ContentLanguagePreferenceSchema.exactOptional(),
    sortRule: ActivityEntrySortRuleSchema.exactOptional(),
  }),
  response: ActivityEntryForApiContractPartialFindResultSchema,
})

export const getApiAlbumsHandler = defineHandler({
  query: z.object({
    query: z.string().default('').exactOptional(),
    discTypes: DiscTypeSchema.exactOptional(),
    'tagName[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'tagId[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    childTags: z.stringbool().default(false).exactOptional(),
    'artistId[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    artistParticipationStatus: ArtistAlbumParticipationStatusSchema.exactOptional(),
    childVoicebanks: z.stringbool().default(false).exactOptional(),
    includeMembers: z.stringbool().default(false).exactOptional(),
    barcode: z.string().exactOptional(),
    status: EntryStatusSchema.exactOptional(),
    releaseDateAfter: z.iso.datetime({ offset: true }).exactOptional(),
    releaseDateBefore: z.iso.datetime({ offset: true }).exactOptional(),
    advancedFilters: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.strictObject({
            filterType: AdvancedFilterTypeSchema.exactOptional(),
            negate: z.stringbool().exactOptional(),
            param: z.string().nullable().exactOptional(),
          }),
        ),
      )
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(10)
      .exactOptional(),
    getTotalCount: z.stringbool().default(false).exactOptional(),
    sort: AlbumSortRuleSchema.exactOptional(),
    preferAccurateMatches: z.stringbool().default(false).exactOptional(),
    deleted: z.stringbool().default(false).exactOptional(),
    nameMatchMode: NameMatchModeSchema.exactOptional(),
    fields: AlbumOptionalFieldsSchema.exactOptional(),
    lang: ContentLanguagePreferenceSchema.exactOptional(),
  }),
  response: AlbumForApiContractPartialFindResultSchema,
})

export const postApiAlbumsCommentsCommentIdHandler = defineHandler({
  param: z.object({
    commentId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  json: CommentForApiContractSchema,
})

export const deleteApiAlbumsCommentsCommentIdHandler = defineHandler({
  param: z.object({
    commentId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const getApiAlbumsNamesHandler = defineHandler({
  query: z.object({
    query: z.string().default('').exactOptional(),
    nameMatchMode: NameMatchModeSchema.exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(15)
      .exactOptional(),
  }),
  response: z.array(z.string()),
})

export const getApiAlbumsNewHandler = defineHandler({
  query: z.object({
    languagePreference: ContentLanguagePreferenceSchema.exactOptional(),
    fields: AlbumOptionalFieldsSchema.exactOptional(),
  }),
  response: z.array(AlbumForApiContractSchema),
})

export const getApiAlbumsTopHandler = defineHandler({
  query: z.object({
    'ignoreIds[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    languagePreference: ContentLanguagePreferenceSchema.exactOptional(),
    fields: AlbumOptionalFieldsSchema.exactOptional(),
  }),
  response: z.array(AlbumForApiContractSchema),
})

export const getApiAlbumsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    fields: AlbumOptionalFieldsSchema.exactOptional(),
    songFields: SongOptionalFieldsSchema.exactOptional(),
    lang: ContentLanguagePreferenceSchema.exactOptional(),
  }),
  response: AlbumForApiContractSchema,
})

export const deleteApiAlbumsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({ notes: z.string().default('').exactOptional() }),
})

export const getApiAlbumsIdCommentsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(CommentForApiContractSchema),
})

export const postApiAlbumsIdCommentsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  json: CommentForApiContractSchema,
  response: CommentForApiContractSchema,
})

export const getApiAlbumsIdReviewsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({ languageCode: z.string().exactOptional() }),
  response: z.array(AlbumReviewContractSchema),
})

export const postApiAlbumsIdReviewsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  json: AlbumReviewContractSchema,
  response: AlbumReviewContractSchema,
})

export const deleteApiAlbumsIdReviewsReviewIdHandler = defineHandler({
  param: z.object({
    reviewId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    id: z.string(),
  }),
})

export const getApiAlbumsIdTracksHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    fields: SongOptionalFieldsSchema.exactOptional(),
    lang: ContentLanguagePreferenceSchema.exactOptional(),
  }),
  response: z.array(SongInAlbumForApiContractSchema),
})

export const getApiAlbumsIdTracksFieldsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    'field[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    discNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    lang: ContentLanguagePreferenceSchema.exactOptional(),
  }),
  response: z.array(z.record(z.string(), z.string())),
})

export const getApiAlbumsIdUserCollectionsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({ languagePreference: ContentLanguagePreferenceSchema.exactOptional() }),
  response: z.array(AlbumForUserForApiContractSchema),
})

export const getApiArtistsHandler = defineHandler({
  query: z.object({
    query: z.string().default('').exactOptional(),
    artistTypes: z.string().exactOptional(),
    allowBaseVoicebanks: z.stringbool().default(true).exactOptional(),
    'tagName[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'tagId[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    childTags: z.stringbool().default(false).exactOptional(),
    followedByUserId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    status: EntryStatusSchema.exactOptional(),
    advancedFilters: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.strictObject({
            filterType: AdvancedFilterTypeSchema.exactOptional(),
            negate: z.stringbool().exactOptional(),
            param: z.string().nullable().exactOptional(),
          }),
        ),
      )
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(10)
      .exactOptional(),
    getTotalCount: z.stringbool().default(false).exactOptional(),
    sort: ArtistSortRuleSchema.exactOptional(),
    preferAccurateMatches: z.stringbool().default(false).exactOptional(),
    nameMatchMode: NameMatchModeSchema.exactOptional(),
    fields: ArtistOptionalFieldsSchema.exactOptional(),
    lang: ContentLanguagePreferenceSchema.exactOptional(),
  }),
  response: ArtistForApiContractPartialFindResultSchema,
})

export const postApiArtistsCommentsCommentIdHandler = defineHandler({
  param: z.object({
    commentId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  json: CommentForApiContractSchema,
})

export const deleteApiArtistsCommentsCommentIdHandler = defineHandler({
  param: z.object({
    commentId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const getApiArtistsNamesHandler = defineHandler({
  query: z.object({
    query: z.string().default('').exactOptional(),
    nameMatchMode: NameMatchModeSchema.exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(15)
      .exactOptional(),
  }),
  response: z.array(z.string()),
})

export const getApiArtistsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    fields: ArtistOptionalFieldsSchema.exactOptional(),
    relations: ArtistRelationsFieldsSchema.exactOptional(),
    lang: ContentLanguagePreferenceSchema.exactOptional(),
  }),
  response: ArtistForApiContractSchema,
})

export const deleteApiArtistsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({ notes: z.string().default('').exactOptional() }),
})

export const getApiArtistsIdCommentsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(CommentForApiContractSchema),
})

export const postApiArtistsIdCommentsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  json: CommentForApiContractSchema,
  response: CommentForApiContractSchema,
})

export const getApiCommentsHandler = defineHandler({
  query: z.object({
    before: z.iso.datetime({ offset: true }).exactOptional(),
    since: z.iso.datetime({ offset: true }).exactOptional(),
    userId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    entryType: EntryTypeSchema.exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
    getTotalCount: z.stringbool().default(false).exactOptional(),
    fields: CommentOptionalFieldsSchema.exactOptional(),
    entryFields: EntryOptionalFieldsSchema.exactOptional(),
    lang: ContentLanguagePreferenceSchema.exactOptional(),
    sortRule: CommentSortRuleSchema.exactOptional(),
  }),
  response: CommentForApiContractPartialFindResultSchema,
})

export const getApiCommentsEntryTypeCommentsHandler = defineHandler({
  param: z.object({ entryType: EntryTypeSchema }),
  query: z.object({
    entryId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: CommentForApiContractPartialFindResultSchema,
})

export const postApiCommentsEntryTypeCommentsHandler = defineHandler({
  param: z.object({ entryType: EntryTypeSchema }),
  json: CommentForApiContractSchema,
  response: CommentForApiContractSchema,
})

export const postApiCommentsEntryTypeCommentsCommentIdHandler = defineHandler({
  param: z.object({
    entryType: EntryTypeSchema,
    commentId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  json: CommentForApiContractSchema,
})

export const deleteApiCommentsEntryTypeCommentsCommentIdHandler = defineHandler({
  param: z.object({
    entryType: EntryTypeSchema,
    commentId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const postApiDiscussionsCommentsCommentIdHandler = defineHandler({
  param: z.object({
    commentId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  json: CommentForApiContractSchema,
})

export const deleteApiDiscussionsCommentsCommentIdHandler = defineHandler({
  param: z.object({
    commentId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const getApiDiscussionsFoldersHandler = defineHandler({
  query: z.object({ fields: DiscussionFolderOptionalFieldsSchema.exactOptional() }),
  response: z.array(DiscussionFolderContractSchema),
})

export const postApiDiscussionsFoldersHandler = defineHandler({
  json: DiscussionFolderContractSchema,
  response: DiscussionFolderContractSchema,
})

export const getApiDiscussionsFoldersFolderIdTopicsHandler = defineHandler({
  param: z.object({
    folderId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({ fields: DiscussionTopicOptionalFieldsSchema.exactOptional() }),
  response: z.array(DiscussionTopicContractSchema),
})

export const postApiDiscussionsFoldersFolderIdTopicsHandler = defineHandler({
  param: z.object({
    folderId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  json: DiscussionTopicContractSchema,
  response: DiscussionTopicContractSchema,
})

export const getApiDiscussionsTopicsHandler = defineHandler({
  query: z.object({
    folderId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(10)
      .exactOptional(),
    getTotalCount: z.stringbool().default(false).exactOptional(),
    sort: DiscussionTopicSortRuleSchema.exactOptional(),
    fields: DiscussionTopicOptionalFieldsSchema.exactOptional(),
  }),
  response: DiscussionTopicContractPartialFindResultSchema,
})

export const getApiDiscussionsTopicsTopicIdHandler = defineHandler({
  param: z.object({
    topicId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({ fields: DiscussionTopicOptionalFieldsSchema.exactOptional() }),
  response: DiscussionTopicContractSchema,
})

export const postApiDiscussionsTopicsTopicIdHandler = defineHandler({
  param: z.object({
    topicId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  json: DiscussionTopicContractSchema,
})

export const deleteApiDiscussionsTopicsTopicIdHandler = defineHandler({
  param: z.object({
    topicId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const postApiDiscussionsTopicsTopicIdCommentsHandler = defineHandler({
  param: z.object({
    topicId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  json: CommentForApiContractSchema,
  response: CommentForApiContractSchema,
})

export const getApiEntriesHandler = defineHandler({
  query: z.object({
    query: z.string().default('').exactOptional(),
    'tagName[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'tagId[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    childTags: z.stringbool().default(false).exactOptional(),
    entryTypes: EntryTypesSchema.exactOptional(),
    status: EntryStatusSchema.exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(10)
      .exactOptional(),
    getTotalCount: z.stringbool().default(false).exactOptional(),
    sort: EntrySortRuleSchema.exactOptional(),
    nameMatchMode: NameMatchModeSchema.exactOptional(),
    fields: EntryOptionalFieldsSchema.exactOptional(),
    lang: ContentLanguagePreferenceSchema.exactOptional(),
  }),
  response: EntryForApiContractPartialFindResultSchema,
})

export const getApiEntriesNamesHandler = defineHandler({
  query: z.object({
    query: z.string().default('').exactOptional(),
    nameMatchMode: NameMatchModeSchema.exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(10)
      .exactOptional(),
  }),
  response: z.array(z.string()),
})

export const getApiEntryTypesEntryTypeSubTypeTagHandler = defineHandler({
  param: z.object({ entryType: EntryTypeSchema, subType: z.string() }),
  query: z.object({ fields: TagOptionalFieldsSchema.exactOptional() }),
  response: TagForApiContractSchema,
})

export const getApiPvsForSongsHandler = defineHandler({
  query: z.object({
    name: z.string().exactOptional(),
    author: z.string().exactOptional(),
    service: PVServiceSchema.exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(10)
      .exactOptional(),
    getTotalCount: z.stringbool().default(false).exactOptional(),
    lang: ContentLanguagePreferenceSchema.exactOptional(),
  }),
  response: PVForSongContractPartialFindResultSchema,
})

export const getApiReleaseEventSeriesHandler = defineHandler({
  query: z.object({
    query: z.string().default('').exactOptional(),
    fields: ReleaseEventSeriesOptionalFieldsSchema.exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(10)
      .exactOptional(),
    getTotalCount: z.stringbool().default(false).exactOptional(),
    nameMatchMode: NameMatchModeSchema.exactOptional(),
    lang: ContentLanguagePreferenceSchema.exactOptional(),
  }),
  response: ReleaseEventSeriesForApiContractPartialFindResultSchema,
})

export const getApiReleaseEventSeriesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    fields: ReleaseEventSeriesOptionalFieldsSchema.exactOptional(),
    lang: ContentLanguagePreferenceSchema.exactOptional(),
  }),
  response: ReleaseEventSeriesForApiContractSchema,
})

export const deleteApiReleaseEventSeriesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    notes: z.string().default('').exactOptional(),
    hardDelete: z.stringbool().default(false).exactOptional(),
  }),
})

export const getApiReleaseEventSeriesIdForEditHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ReleaseEventSeriesForEditForApiContractSchema,
})

export const getApiReleaseEventsHandler = defineHandler({
  query: z.object({
    query: z.string().default('').exactOptional(),
    nameMatchMode: NameMatchModeSchema.exactOptional(),
    seriesId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    afterDate: z.iso.datetime({ offset: true }).exactOptional(),
    beforeDate: z.iso.datetime({ offset: true }).exactOptional(),
    category: EventCategorySchema.exactOptional(),
    userCollectionId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    'tagId[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    childTags: z.stringbool().default(false).exactOptional(),
    'artistId[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    childVoicebanks: z.stringbool().default(false).exactOptional(),
    includeMembers: z.stringbool().default(false).exactOptional(),
    status: EntryStatusSchema.exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(10)
      .exactOptional(),
    getTotalCount: z.stringbool().default(false).exactOptional(),
    sort: EventSortRuleSchema.exactOptional(),
    fields: ReleaseEventOptionalFieldsSchema.exactOptional(),
    lang: ContentLanguagePreferenceSchema.exactOptional(),
    sortDirection: SortDirectionSchema.exactOptional(),
  }),
  response: ReleaseEventForApiContractPartialFindResultSchema,
})

export const getApiReleaseEventsNamesHandler = defineHandler({
  query: z.object({
    query: z.string().default('').exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(10)
      .exactOptional(),
  }),
  response: z.array(z.string()),
})

export const getApiReleaseEventsEventIdAlbumsHandler = defineHandler({
  param: z.object({
    eventId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    fields: AlbumOptionalFieldsSchema.exactOptional(),
    lang: ContentLanguagePreferenceSchema.exactOptional(),
  }),
  response: z.array(AlbumForApiContractSchema),
})

export const getApiReleaseEventsEventIdPublishedSongsHandler = defineHandler({
  param: z.object({
    eventId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    fields: SongOptionalFieldsSchema.exactOptional(),
    lang: ContentLanguagePreferenceSchema.exactOptional(),
  }),
  response: z.array(SongForApiContractSchema),
})

export const postApiReleaseEventsEventIdReportsHandler = defineHandler({
  param: z.object({
    eventId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    reportType: EventReportTypeSchema.exactOptional(),
    notes: z.string().exactOptional(),
    versionNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
})

export const getApiReleaseEventsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    fields: ReleaseEventOptionalFieldsSchema.exactOptional(),
    lang: ContentLanguagePreferenceSchema.exactOptional(),
  }),
  response: ReleaseEventForApiContractSchema,
})

export const deleteApiReleaseEventsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    notes: z.string().default('').exactOptional(),
    hardDelete: z.stringbool().default(false).exactOptional(),
  }),
})

export const getApiResourcesCultureCodeHandler = defineHandler({
  param: z.object({ cultureCode: z.string() }),
  query: z.object({
    'setNames[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.record(z.string(), z.record(z.string(), z.string())),
})

export const postApiSongListsHandler = defineHandler({
  json: SongListForEditForApiContractSchema,
  response: z.int32(),
})

export const postApiSongListsCommentsCommentIdHandler = defineHandler({
  param: z.object({
    commentId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  json: CommentForApiContractSchema,
})

export const deleteApiSongListsCommentsCommentIdHandler = defineHandler({
  param: z.object({
    commentId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const getApiSongListsFeaturedHandler = defineHandler({
  query: z.object({
    query: z.string().default('').exactOptional(),
    'tagId[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    childTags: z.stringbool().default(false).exactOptional(),
    nameMatchMode: NameMatchModeSchema.exactOptional(),
    featuredCategory: SongListFeaturedCategorySchema.exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(10)
      .exactOptional(),
    getTotalCount: z.stringbool().default(false).exactOptional(),
    sort: SongListSortRuleSchema.exactOptional(),
    fields: SongListOptionalFieldsSchema.exactOptional(),
    lang: ContentLanguagePreferenceSchema.exactOptional(),
  }),
  response: SongListForApiContractPartialFindResultSchema,
})

export const getApiSongListsFeaturedNamesHandler = defineHandler({
  query: z.object({
    query: z.string().default('').exactOptional(),
    nameMatchMode: NameMatchModeSchema.exactOptional(),
    featuredCategory: SongListFeaturedCategorySchema.exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(10)
      .exactOptional(),
  }),
  response: z.array(z.string()),
})

export const deleteApiSongListsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    notes: z.string().default('').exactOptional(),
    hardDelete: z.stringbool().default(false).exactOptional(),
  }),
})

export const getApiSongListsListIdCommentsHandler = defineHandler({
  param: z.object({
    listId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: CommentForApiContractPartialFindResultSchema,
})

export const postApiSongListsListIdCommentsHandler = defineHandler({
  param: z.object({
    listId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  json: CommentForApiContractSchema,
  response: CommentForApiContractSchema,
})

export const getApiSongListsListIdSongsHandler = defineHandler({
  param: z.object({
    listId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    query: z.string().default('').exactOptional(),
    songTypes: z.string().exactOptional(),
    pvServices: PVServicesSchema.exactOptional(),
    'tagId[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    'artistId[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    childVoicebanks: z.stringbool().default(false).exactOptional(),
    advancedFilters: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.strictObject({
            filterType: AdvancedFilterTypeSchema.exactOptional(),
            negate: z.stringbool().exactOptional(),
            param: z.string().nullable().exactOptional(),
          }),
        ),
      )
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(10)
      .exactOptional(),
    getTotalCount: z.stringbool().default(false).exactOptional(),
    sort: SongSortRuleSchema.exactOptional(),
    nameMatchMode: NameMatchModeSchema.exactOptional(),
    fields: SongOptionalFieldsSchema.exactOptional(),
    lang: ContentLanguagePreferenceSchema.exactOptional(),
  }),
  response: SongInListForApiContractPartialFindResultSchema,
})

export const getApiSongsHandler = defineHandler({
  query: z.object({
    query: z.string().default('').exactOptional(),
    songTypes: z.string().exactOptional(),
    afterDate: z.iso.datetime({ offset: true }).exactOptional(),
    beforeDate: z.iso.datetime({ offset: true }).exactOptional(),
    'tagName[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'tagId[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    childTags: z.stringbool().default(false).exactOptional(),
    unifyTypesAndTags: z.stringbool().default(false).exactOptional(),
    'artistId[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    artistParticipationStatus: ArtistAlbumParticipationStatusSchema.exactOptional(),
    childVoicebanks: z.stringbool().default(false).exactOptional(),
    includeMembers: z.stringbool().default(false).exactOptional(),
    onlyWithPvs: z.stringbool().default(false).exactOptional(),
    pvServices: PVServicesSchema.exactOptional(),
    since: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    minScore: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    userCollectionId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    releaseEventId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    parentSongId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    status: EntryStatusSchema.exactOptional(),
    advancedFilters: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.strictObject({
            filterType: AdvancedFilterTypeSchema.exactOptional(),
            negate: z.stringbool().exactOptional(),
            param: z.string().nullable().exactOptional(),
          }),
        ),
      )
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(10)
      .exactOptional(),
    getTotalCount: z.stringbool().default(false).exactOptional(),
    sort: SongSortRuleSchema.exactOptional(),
    preferAccurateMatches: z.stringbool().default(false).exactOptional(),
    nameMatchMode: NameMatchModeSchema.exactOptional(),
    fields: SongOptionalFieldsSchema.exactOptional(),
    lang: ContentLanguagePreferenceSchema.exactOptional(),
    minMilliBpm: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    maxMilliBpm: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    minLength: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    maxLength: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: SongForApiContractPartialFindResultSchema,
})

export const getApiSongsByPvHandler = defineHandler({
  query: z.object({
    pvService: PVServiceSchema.exactOptional(),
    pvId: z.string().exactOptional(),
    fields: SongOptionalFieldsSchema.exactOptional(),
    lang: ContentLanguagePreferenceSchema.exactOptional(),
  }),
  response: SongForApiContractSchema,
})

export const postApiSongsCommentsCommentIdHandler = defineHandler({
  param: z.object({
    commentId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  json: CommentForApiContractSchema,
})

export const deleteApiSongsCommentsCommentIdHandler = defineHandler({
  param: z.object({
    commentId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const getApiSongsHighlightedHandler = defineHandler({
  query: z.object({
    languagePreference: ContentLanguagePreferenceSchema.exactOptional(),
    fields: SongOptionalFieldsSchema.exactOptional(),
  }),
  response: z.array(SongForApiContractSchema),
})

export const getApiSongsLyricsLyricsIdHandler = defineHandler({
  param: z.object({
    lyricsId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: LyricsForSongContractSchema,
})

export const getApiSongsNamesHandler = defineHandler({
  query: z.object({
    query: z.string().default('').exactOptional(),
    nameMatchMode: NameMatchModeSchema.exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(15)
      .exactOptional(),
  }),
  response: z.array(z.string()),
})

export const getApiSongsTopRatedHandler = defineHandler({
  query: z.object({
    durationHours: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    startDate: z.iso.datetime({ offset: true }).exactOptional(),
    filterBy: TopSongsDateFilterTypeSchema.exactOptional(),
    vocalist: SongVocalistSelectionSchema.exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(25)
      .exactOptional(),
    fields: SongOptionalFieldsSchema.exactOptional(),
    languagePreference: ContentLanguagePreferenceSchema.exactOptional(),
  }),
  response: z.array(SongForApiContractSchema),
})

export const getApiSongsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    fields: SongOptionalFieldsSchema.exactOptional(),
    lang: ContentLanguagePreferenceSchema.exactOptional(),
  }),
  response: SongForApiContractSchema,
})

export const deleteApiSongsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({ notes: z.string().default('').exactOptional() }),
})

export const getApiSongsIdCommentsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(CommentForApiContractSchema),
})

export const postApiSongsIdCommentsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  json: CommentForApiContractSchema,
  response: CommentForApiContractSchema,
})

export const getApiSongsIdDerivedHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    fields: SongOptionalFieldsSchema.exactOptional(),
    lang: ContentLanguagePreferenceSchema.exactOptional(),
  }),
  response: z.array(SongForApiContractSchema),
})

export const getApiSongsIdRatingsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    userFields: UserOptionalFieldsSchema.exactOptional(),
    lang: ContentLanguagePreferenceSchema.exactOptional(),
  }),
  response: z.array(RatedSongForUserForApiContractSchema),
})

export const postApiSongsIdRatingsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  json: SongRatingContractSchema,
})

export const getApiSongsIdRelatedHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    fields: SongOptionalFieldsSchema.exactOptional(),
    lang: ContentLanguagePreferenceSchema.exactOptional(),
  }),
  response: RelatedSongsContractSchema,
})

export const getApiTagsHandler = defineHandler({
  query: z.object({
    query: z.string().default('').exactOptional(),
    allowChildren: z.stringbool().default(true).exactOptional(),
    categoryName: z.string().default('').exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(10)
      .exactOptional(),
    getTotalCount: z.stringbool().default(false).exactOptional(),
    nameMatchMode: NameMatchModeSchema.exactOptional(),
    sort: TagSortRuleSchema.exactOptional(),
    preferAccurateMatches: z.stringbool().default(false).exactOptional(),
    fields: TagOptionalFieldsSchema.exactOptional(),
    lang: ContentLanguagePreferenceSchema.exactOptional(),
    target: TagTargetTypesSchema.exactOptional(),
  }),
  response: TagForApiContractPartialFindResultSchema,
})

export const postApiTagsHandler = defineHandler({
  query: z.object({ name: z.string().exactOptional() }),
  response: TagBaseContractSchema,
})

export const getApiTagsByNameNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    fields: TagOptionalFieldsSchema.exactOptional(),
    lang: ContentLanguagePreferenceSchema.exactOptional(),
  }),
  response: TagForApiContractSchema,
})

export const getApiTagsCategoryNamesHandler = defineHandler({
  query: z.object({
    query: z.string().default('').exactOptional(),
    nameMatchMode: NameMatchModeSchema.exactOptional(),
  }),
  response: z.array(z.string()),
})

export const postApiTagsCommentsCommentIdHandler = defineHandler({
  param: z.object({
    commentId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  json: CommentForApiContractSchema,
})

export const deleteApiTagsCommentsCommentIdHandler = defineHandler({
  param: z.object({
    commentId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const getApiTagsNamesHandler = defineHandler({
  query: z.object({
    query: z.string().default('').exactOptional(),
    allowAliases: z.stringbool().default(true).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(10)
      .exactOptional(),
  }),
  response: z.array(z.string()),
})

export const getApiTagsTopHandler = defineHandler({
  query: z.object({
    categoryName: z.string().exactOptional(),
    entryType: EntryTypeSchema.exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(15)
      .exactOptional(),
    lang: ContentLanguagePreferenceSchema.exactOptional(),
  }),
  response: z.array(TagBaseContractSchema),
})

export const getApiTagsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    fields: TagOptionalFieldsSchema.exactOptional(),
    lang: ContentLanguagePreferenceSchema.exactOptional(),
  }),
  response: TagForApiContractSchema,
})

export const deleteApiTagsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    notes: z.string().default('').exactOptional(),
    hardDelete: z.stringbool().default(false).exactOptional(),
  }),
})

export const getApiTagsTagIdChildrenHandler = defineHandler({
  param: z.object({
    tagId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    fields: TagOptionalFieldsSchema.exactOptional(),
    lang: ContentLanguagePreferenceSchema.exactOptional(),
  }),
  response: z.array(TagForApiContractSchema),
})

export const getApiTagsTagIdCommentsHandler = defineHandler({
  param: z.object({
    tagId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: CommentForApiContractPartialFindResultSchema,
})

export const postApiTagsTagIdCommentsHandler = defineHandler({
  param: z.object({
    tagId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  json: CommentForApiContractSchema,
  response: CommentForApiContractSchema,
})

export const postApiTagsTagIdReportsHandler = defineHandler({
  param: z.object({
    tagId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    reportType: TagReportTypeSchema.exactOptional(),
    notes: z.string().exactOptional(),
    versionNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
})

export const getApiUsersHandler = defineHandler({
  query: z.object({
    query: z.string().default('').exactOptional(),
    groups: UserGroupIdSchema.exactOptional(),
    joinDateAfter: z.iso.datetime({ offset: true }).exactOptional(),
    joinDateBefore: z.iso.datetime({ offset: true }).exactOptional(),
    nameMatchMode: NameMatchModeSchema.exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(10)
      .exactOptional(),
    getTotalCount: z.stringbool().default(false).exactOptional(),
    sort: UserSortRuleSchema.exactOptional(),
    includeDisabled: z.stringbool().default(false).exactOptional(),
    onlyVerified: z.stringbool().default(false).exactOptional(),
    knowsLanguage: z.string().exactOptional(),
    fields: UserOptionalFieldsSchema.exactOptional(),
  }),
  response: UserForApiContractPartialFindResultSchema,
})

export const getApiUsersCurrentHandler = defineHandler({
  query: z.object({ fields: UserOptionalFieldsSchema.exactOptional() }),
  response: UserForApiContractSchema,
})

export const getApiUsersCurrentAlbumCollectionStatusesAlbumIdHandler = defineHandler({
  param: z.object({
    albumId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: AlbumForUserForApiContractSchema,
})

export const postApiUsersCurrentAlbumsAlbumIdHandler = defineHandler({
  param: z.object({
    albumId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    collectionStatus: PurchaseStatusSchema.exactOptional(),
    mediaType: MediaTypeSchema.exactOptional(),
    rating: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.string(),
})

export const getApiUsersCurrentFollowedArtistsArtistIdHandler = defineHandler({
  param: z.object({
    artistId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ArtistForUserForApiContractSchema,
})

export const postApiUsersCurrentFollowedTagsTagIdHandler = defineHandler({
  param: z.object({
    tagId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const deleteApiUsersCurrentFollowedTagsTagIdHandler = defineHandler({
  param: z.object({
    tagId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const getApiUsersCurrentRatedSongsSongIdHandler = defineHandler({
  param: z.object({
    songId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: SongVoteRatingSchema,
})

export const postApiUsersCurrentRefreshEntryEditHandler = defineHandler({
  query: z.object({
    entryType: EntryTypeSchema.exactOptional(),
    entryId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: EntryEditDataContractSchema,
})

export const postApiUsersCurrentSongTagsSongIdHandler = defineHandler({
  param: z.object({
    songId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const getApiUsersMessagesMessageIdHandler = defineHandler({
  param: z.object({
    messageId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: UserMessageContractSchema,
})

export const getApiUsersNamesHandler = defineHandler({
  query: z.object({
    query: z.string().default('').exactOptional(),
    nameMatchMode: NameMatchModeSchema.exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(10)
      .exactOptional(),
    includeDisabled: z.stringbool().default(false).exactOptional(),
  }),
  response: z.array(z.string()),
})

export const postApiUsersProfileCommentsCommentIdHandler = defineHandler({
  param: z.object({
    commentId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  json: CommentForApiContractSchema,
})

export const deleteApiUsersProfileCommentsCommentIdHandler = defineHandler({
  param: z.object({
    commentId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const getApiUsersIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({ fields: UserOptionalFieldsSchema.exactOptional() }),
  response: UserForApiContractSchema,
})

export const getApiUsersIdAlbumCollectionStatusesAlbumIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    albumId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: AlbumForUserForApiContractSchema,
})

export const getApiUsersIdAlbumsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    query: z.string().default('').exactOptional(),
    tagId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    tag: z.string().exactOptional(),
    artistId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    purchaseStatuses: PurchaseStatusesSchema.exactOptional(),
    releaseEventId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    albumTypes: DiscTypeSchema.exactOptional(),
    advancedFilters: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.strictObject({
            filterType: AdvancedFilterTypeSchema.exactOptional(),
            negate: z.stringbool().exactOptional(),
            param: z.string().nullable().exactOptional(),
          }),
        ),
      )
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(10)
      .exactOptional(),
    getTotalCount: z.stringbool().default(false).exactOptional(),
    sort: AlbumSortRuleSchema.exactOptional(),
    nameMatchMode: NameMatchModeSchema.exactOptional(),
    fields: AlbumOptionalFieldsSchema.exactOptional(),
    lang: ContentLanguagePreferenceSchema.exactOptional(),
    mediaType: MediaTypeSchema.exactOptional(),
  }),
  response: AlbumForUserForApiContractPartialFindResultSchema,
})

export const getApiUsersIdEventsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({ relationshipType: UserEventRelationshipTypeSchema.exactOptional() }),
  response: z.array(ReleaseEventForApiContractSchema),
})

export const getApiUsersIdFollowedArtistsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    query: z.string().default('').exactOptional(),
    'tagId[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    artistType: ArtistTypeSchema.exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(10)
      .exactOptional(),
    getTotalCount: z.stringbool().default(false).exactOptional(),
    sort: ArtistSortRuleSchema.exactOptional(),
    nameMatchMode: NameMatchModeSchema.exactOptional(),
    fields: ArtistOptionalFieldsSchema.exactOptional(),
    lang: ContentLanguagePreferenceSchema.exactOptional(),
  }),
  response: ArtistForUserForApiContractPartialFindResultSchema,
})

export const getApiUsersIdFollowedArtistsArtistIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    artistId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ArtistForUserForApiContractSchema,
})

export const getApiUsersIdMessagesHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    inbox: UserInboxTypeSchema.exactOptional(),
    unread: z.stringbool().default(false).exactOptional(),
    anotherUserId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(10)
      .exactOptional(),
    getTotalCount: z.stringbool().default(false).exactOptional(),
  }),
  response: UserMessageContractPartialFindResultSchema,
})

export const postApiUsersIdMessagesHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  json: UserMessageContractSchema,
  response: UserMessageContractSchema,
})

export const deleteApiUsersIdMessagesHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    messageId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
  }),
})

export const getApiUsersIdProfileCommentsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(10)
      .exactOptional(),
    getTotalCount: z.stringbool().default(false).exactOptional(),
  }),
  response: CommentForApiContractPartialFindResultSchema,
})

export const postApiUsersIdProfileCommentsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  json: CommentForApiContractSchema,
  response: CommentForApiContractSchema,
})

export const getApiUsersIdRatedSongsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    query: z.string().default('').exactOptional(),
    tagName: z.string().exactOptional(),
    'tagId[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    'artistId[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    childVoicebanks: z.stringbool().default(false).exactOptional(),
    artistGrouping: LogicalGroupingSchema.exactOptional(),
    rating: SongVoteRatingSchema.exactOptional(),
    songListId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    groupByRating: z.stringbool().default(true).exactOptional(),
    pvServices: PVServicesSchema.exactOptional(),
    advancedFilters: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.strictObject({
            filterType: AdvancedFilterTypeSchema.exactOptional(),
            negate: z.stringbool().exactOptional(),
            param: z.string().nullable().exactOptional(),
          }),
        ),
      )
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(10)
      .exactOptional(),
    getTotalCount: z.stringbool().default(false).exactOptional(),
    sort: RatedSongForUserSortRuleSchema.exactOptional(),
    nameMatchMode: NameMatchModeSchema.exactOptional(),
    fields: SongOptionalFieldsSchema.exactOptional(),
    lang: ContentLanguagePreferenceSchema.exactOptional(),
  }),
  response: RatedSongForUserForApiContractPartialFindResultSchema,
})

export const getApiUsersIdRatedSongsSongIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    songId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: SongVoteRatingSchema,
})

export const postApiUsersIdReportsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  json: CreateReportModelSchema,
  response: z.boolean(),
})

export const postApiUsersIdSettingsSettingNameHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    settingName: z.string(),
  }),
  json: z.string(),
})

export const getApiUsersIdSongListsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    query: z.string().default('').exactOptional(),
    'tagId[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    childTags: z.stringbool().default(false).exactOptional(),
    nameMatchMode: NameMatchModeSchema.exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(10)
      .exactOptional(),
    getTotalCount: z.stringbool().default(false).exactOptional(),
    sort: SongListSortRuleSchema.exactOptional(),
    fields: SongListOptionalFieldsSchema.exactOptional(),
  }),
  response: SongListForApiContractPartialFindResultSchema,
})

export const getApiVenuesHandler = defineHandler({
  query: z.object({
    query: z.string().default('').exactOptional(),
    fields: VenueOptionalFieldsSchema.exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(10)
      .exactOptional(),
    getTotalCount: z.stringbool().default(false).exactOptional(),
    nameMatchMode: NameMatchModeSchema.exactOptional(),
    lang: ContentLanguagePreferenceSchema.exactOptional(),
    sortRule: VenueSortRuleSchema.exactOptional(),
    latitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    longitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    radius: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    distanceUnit: DistanceUnitSchema.exactOptional(),
  }),
  response: VenueForApiContractPartialFindResultSchema,
})

export const deleteApiVenuesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    notes: z.string().default('').exactOptional(),
    hardDelete: z.stringbool().default(false).exactOptional(),
  }),
})

export const postApiVenuesIdReportsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    reportType: VenueReportTypeSchema.exactOptional(),
    notes: z.string().exactOptional(),
    versionNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
})
