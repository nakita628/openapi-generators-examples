import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ActivityEntryForApiContractPartialFindResultSchema,
  ActivityEntryOptionalFieldsSchema,
  ActivityEntrySortRuleSchema,
  AdvancedSearchFilterParamsSchema,
  AlbumForApiContractPartialFindResultSchema,
  AlbumForApiContractSchema,
  AlbumForUserForApiContractPartialFindResultSchema,
  AlbumForUserForApiContractSchema,
  AlbumOptionalFieldsSchema,
  AlbumReviewContractSchema,
  AlbumSortRuleSchema,
  ArtistAlbumParticipationStatusSchema,
  ArtistForApiContractPartialFindResultSchema,
  ArtistForApiContractSchema,
  ArtistForUserForApiContractPartialFindResultSchema,
  ArtistForUserForApiContractSchema,
  ArtistOptionalFieldsSchema,
  ArtistRelationsFieldsSchema,
  ArtistSortRuleSchema,
  ArtistTypeSchema,
  CommentForApiContractPartialFindResultSchema,
  CommentForApiContractSchema,
  CommentOptionalFieldsSchema,
  CommentSortRuleSchema,
  ContentLanguagePreferenceSchema,
  DiscTypeSchema,
  DiscussionFolderContractSchema,
  DiscussionFolderOptionalFieldsSchema,
  DiscussionTopicContractPartialFindResultSchema,
  DiscussionTopicContractSchema,
  DiscussionTopicOptionalFieldsSchema,
  DiscussionTopicSortRuleSchema,
  DistanceUnitSchema,
  EntryEditDataContractSchema,
  EntryEditEventSchema,
  EntryForApiContractPartialFindResultSchema,
  EntryForApiContractSchema,
  EntryOptionalFieldsSchema,
  EntrySortRuleSchema,
  EntryStatusSchema,
  EntryTypeSchema,
  EntryTypesSchema,
  EventCategorySchema,
  EventReportTypeSchema,
  EventSortRuleSchema,
  LogicalGroupingSchema,
  LyricsForSongContractSchema,
  MediaTypeSchema,
  NameMatchModeSchema,
  PVForSongContractPartialFindResultSchema,
  PVServiceSchema,
  PVServicesSchema,
  PurchaseStatusSchema,
  PurchaseStatusesSchema,
  RatedSongForUserForApiContractPartialFindResultSchema,
  RatedSongForUserForApiContractSchema,
  RatedSongForUserSortRuleSchema,
  RelatedSongsContractSchema,
  ReleaseEventForApiContractPartialFindResultSchema,
  ReleaseEventForApiContractSchema,
  ReleaseEventOptionalFieldsSchema,
  ReleaseEventSeriesForApiContractPartialFindResultSchema,
  ReleaseEventSeriesForApiContractSchema,
  ReleaseEventSeriesForEditForApiContractSchema,
  ReleaseEventSeriesOptionalFieldsSchema,
  SongForApiContractPartialFindResultSchema,
  SongForApiContractSchema,
  SongInAlbumForApiContractSchema,
  SongInListForApiContractPartialFindResultSchema,
  SongListFeaturedCategorySchema,
  SongListForApiContractPartialFindResultSchema,
  SongListForEditForApiContractSchema,
  SongListOptionalFieldsSchema,
  SongListSortRuleSchema,
  SongOptionalFieldsSchema,
  SongSortRuleSchema,
  SongVocalistSelectionSchema,
  SongVoteRatingSchema,
  SortDirectionSchema,
  TagBaseContractSchema,
  TagForApiContractPartialFindResultSchema,
  TagForApiContractSchema,
  TagOptionalFieldsSchema,
  TagReportTypeSchema,
  TagSortRuleSchema,
  TagTargetTypesSchema,
  TopSongsDateFilterTypeSchema,
  UserEventRelationshipTypeSchema,
  UserForApiContractPartialFindResultSchema,
  UserForApiContractSchema,
  UserGroupIdSchema,
  UserInboxTypeSchema,
  UserMessageContractPartialFindResultSchema,
  UserMessageContractSchema,
  UserOptionalFieldsSchema,
  UserReportTypeSchema,
  UserSortRuleSchema,
  VenueForApiContractPartialFindResultSchema,
  VenueOptionalFieldsSchema,
  VenueReportTypeSchema,
  VenueSortRuleSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiActivityEntries: t.procedure
    .input(
      type({
        'before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'userId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'editEvent?': EntryEditEventSchema,
        'entryType?': EntryTypeSchema,
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'getTotalCount?': 'boolean',
        'fields?': ActivityEntryOptionalFieldsSchema,
        'entryFields?': EntryOptionalFieldsSchema,
        'lang?': ContentLanguagePreferenceSchema,
        'sortRule?': ActivityEntrySortRuleSchema,
      }),
    )
    .output(ActivityEntryForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlbums: t.procedure
    .input(
      type({
        'query?': 'string',
        'discTypes?': DiscTypeSchema,
        'tagName[]?': 'string[]',
        'tagId[]?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'childTags?': 'boolean',
        'artistId[]?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'artistParticipationStatus?': ArtistAlbumParticipationStatusSchema,
        'childVoicebanks?': 'boolean',
        'includeMembers?': 'boolean',
        'barcode?': 'string',
        'status?': EntryStatusSchema,
        'releaseDateAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'releaseDateBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'advancedFilters?': type(AdvancedSearchFilterParamsSchema).array(),
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'getTotalCount?': 'boolean',
        'sort?': AlbumSortRuleSchema,
        'preferAccurateMatches?': 'boolean',
        'deleted?': 'boolean',
        'nameMatchMode?': NameMatchModeSchema,
        'fields?': AlbumOptionalFieldsSchema,
        'lang?': ContentLanguagePreferenceSchema,
      }),
    )
    .output(AlbumForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAlbumsCommentsCommentId: t.procedure
    .input(
      type({
        commentId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'author?': UserForApiContractSchema,
        'authorName?': 'string | null',
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'entry?': EntryForApiContractSchema,
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'message?': 'string | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAlbumsCommentsCommentId: t.procedure
    .input(type({ commentId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlbumsNames: t.procedure
    .input(
      type({
        'query?': 'string',
        'nameMatchMode?': NameMatchModeSchema,
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlbumsNew: t.procedure
    .input(
      type({
        'languagePreference?': ContentLanguagePreferenceSchema,
        'fields?': AlbumOptionalFieldsSchema,
      }),
    )
    .output(type(AlbumForApiContractSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlbumsTop: t.procedure
    .input(
      type({
        'ignoreIds[]?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).array(),
        'languagePreference?': ContentLanguagePreferenceSchema,
        'fields?': AlbumOptionalFieldsSchema,
      }),
    )
    .output(type(AlbumForApiContractSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlbumsId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fields?': AlbumOptionalFieldsSchema,
        'songFields?': SongOptionalFieldsSchema,
        'lang?': ContentLanguagePreferenceSchema,
      }),
    )
    .output(AlbumForApiContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAlbumsId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'notes?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlbumsIdComments: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type(CommentForApiContractSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAlbumsIdComments: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'author?': UserForApiContractSchema,
        'authorName?': 'string | null',
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'entry?': EntryForApiContractSchema,
        'message?': 'string | null',
      }),
    )
    .output(CommentForApiContractSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlbumsIdReviews: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'languageCode?': 'string',
      }),
    )
    .output(type(AlbumReviewContractSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAlbumsIdReviews: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'albumId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'languageCode?': 'string | null',
        'text?': 'string | null',
        'title?': 'string | null',
        'user?': UserForApiContractSchema,
      }),
    )
    .output(AlbumReviewContractSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAlbumsIdReviewsReviewId: t.procedure
    .input(
      type({
        reviewId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        id: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlbumsIdTracks: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fields?': SongOptionalFieldsSchema,
        'lang?': ContentLanguagePreferenceSchema,
      }),
    )
    .output(type(SongInAlbumForApiContractSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlbumsIdTracksFields: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'field[]?': 'string[]',
        'discNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'lang?': ContentLanguagePreferenceSchema,
      }),
    )
    .output(type(type({ '[string]': 'string' })).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlbumsIdUserCollections: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'languagePreference?': ContentLanguagePreferenceSchema,
      }),
    )
    .output(type(AlbumForUserForApiContractSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArtists: t.procedure
    .input(
      type({
        'query?': 'string',
        'artistTypes?': 'string',
        'allowBaseVoicebanks?': 'boolean',
        'tagName[]?': 'string[]',
        'tagId[]?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'childTags?': 'boolean',
        'followedByUserId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'status?': EntryStatusSchema,
        'advancedFilters?': type(AdvancedSearchFilterParamsSchema).array(),
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'getTotalCount?': 'boolean',
        'sort?': ArtistSortRuleSchema,
        'preferAccurateMatches?': 'boolean',
        'nameMatchMode?': NameMatchModeSchema,
        'fields?': ArtistOptionalFieldsSchema,
        'lang?': ContentLanguagePreferenceSchema,
      }),
    )
    .output(ArtistForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiArtistsCommentsCommentId: t.procedure
    .input(
      type({
        commentId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'author?': UserForApiContractSchema,
        'authorName?': 'string | null',
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'entry?': EntryForApiContractSchema,
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'message?': 'string | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiArtistsCommentsCommentId: t.procedure
    .input(type({ commentId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArtistsNames: t.procedure
    .input(
      type({
        'query?': 'string',
        'nameMatchMode?': NameMatchModeSchema,
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArtistsId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fields?': ArtistOptionalFieldsSchema,
        'relations?': ArtistRelationsFieldsSchema,
        'lang?': ContentLanguagePreferenceSchema,
      }),
    )
    .output(ArtistForApiContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiArtistsId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'notes?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArtistsIdComments: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type(CommentForApiContractSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiArtistsIdComments: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'author?': UserForApiContractSchema,
        'authorName?': 'string | null',
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'entry?': EntryForApiContractSchema,
        'message?': 'string | null',
      }),
    )
    .output(CommentForApiContractSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiComments: t.procedure
    .input(
      type({
        'before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'userId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'entryType?': EntryTypeSchema,
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'getTotalCount?': 'boolean',
        'fields?': CommentOptionalFieldsSchema,
        'entryFields?': EntryOptionalFieldsSchema,
        'lang?': ContentLanguagePreferenceSchema,
        'sortRule?': CommentSortRuleSchema,
      }),
    )
    .output(CommentForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCommentsEntryTypeComments: t.procedure
    .input(
      type({
        entryType: EntryTypeSchema,
        'entryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(CommentForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCommentsEntryTypeComments: t.procedure
    .input(
      type({
        entryType: EntryTypeSchema,
        'author?': UserForApiContractSchema,
        'authorName?': 'string | null',
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'entry?': EntryForApiContractSchema,
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'message?': 'string | null',
      }),
    )
    .output(CommentForApiContractSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCommentsEntryTypeCommentsCommentId: t.procedure
    .input(
      type({
        entryType: EntryTypeSchema,
        commentId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'author?': UserForApiContractSchema,
        'authorName?': 'string | null',
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'entry?': EntryForApiContractSchema,
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'message?': 'string | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCommentsEntryTypeCommentsCommentId: t.procedure
    .input(
      type({
        entryType: EntryTypeSchema,
        commentId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDiscussionsCommentsCommentId: t.procedure
    .input(
      type({
        commentId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'author?': UserForApiContractSchema,
        'authorName?': 'string | null',
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'entry?': EntryForApiContractSchema,
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'message?': 'string | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDiscussionsCommentsCommentId: t.procedure
    .input(type({ commentId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDiscussionsFolders: t.procedure
    .input(type({ 'fields?': DiscussionFolderOptionalFieldsSchema }))
    .output(type(DiscussionFolderContractSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDiscussionsFolders: t.procedure
    .input(DiscussionFolderContractSchema)
    .output(DiscussionFolderContractSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDiscussionsFoldersFolderIdTopics: t.procedure
    .input(
      type({
        folderId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fields?': DiscussionTopicOptionalFieldsSchema,
      }),
    )
    .output(type(DiscussionTopicContractSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDiscussionsFoldersFolderIdTopics: t.procedure
    .input(
      type({
        folderId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'author?': UserForApiContractSchema,
        'commentCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'comments?': type(type(CommentForApiContractSchema).array()).or('null'),
        'content?': 'string | null',
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'lastComment?': CommentForApiContractSchema,
        'locked?': 'boolean',
        'name?': 'string | null',
      }),
    )
    .output(DiscussionTopicContractSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDiscussionsTopics: t.procedure
    .input(
      type({
        'folderId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'getTotalCount?': 'boolean',
        'sort?': DiscussionTopicSortRuleSchema,
        'fields?': DiscussionTopicOptionalFieldsSchema,
      }),
    )
    .output(DiscussionTopicContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDiscussionsTopicsTopicId: t.procedure
    .input(
      type({
        topicId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fields?': DiscussionTopicOptionalFieldsSchema,
      }),
    )
    .output(DiscussionTopicContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDiscussionsTopicsTopicId: t.procedure
    .input(
      type({
        topicId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDiscussionsTopicsTopicId: t.procedure
    .input(type({ topicId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDiscussionsTopicsTopicIdComments: t.procedure
    .input(
      type({
        topicId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'author?': UserForApiContractSchema,
        'authorName?': 'string | null',
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'entry?': EntryForApiContractSchema,
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'message?': 'string | null',
      }),
    )
    .output(CommentForApiContractSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEntries: t.procedure
    .input(
      type({
        'query?': 'string',
        'tagName[]?': 'string[]',
        'tagId[]?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'childTags?': 'boolean',
        'entryTypes?': EntryTypesSchema,
        'status?': EntryStatusSchema,
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'getTotalCount?': 'boolean',
        'sort?': EntrySortRuleSchema,
        'nameMatchMode?': NameMatchModeSchema,
        'fields?': EntryOptionalFieldsSchema,
        'lang?': ContentLanguagePreferenceSchema,
      }),
    )
    .output(EntryForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEntriesNames: t.procedure
    .input(
      type({
        'query?': 'string',
        'nameMatchMode?': NameMatchModeSchema,
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEntryTypesEntryTypeSubTypeTag: t.procedure
    .input(
      type({ entryType: EntryTypeSchema, subType: 'string', 'fields?': TagOptionalFieldsSchema }),
    )
    .output(TagForApiContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPvsForSongs: t.procedure
    .input(
      type({
        'name?': 'string',
        'author?': 'string',
        'service?': PVServiceSchema,
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'getTotalCount?': 'boolean',
        'lang?': ContentLanguagePreferenceSchema,
      }),
    )
    .output(PVForSongContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReleaseEventSeries: t.procedure
    .input(
      type({
        'query?': 'string',
        'fields?': ReleaseEventSeriesOptionalFieldsSchema,
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'getTotalCount?': 'boolean',
        'nameMatchMode?': NameMatchModeSchema,
        'lang?': ContentLanguagePreferenceSchema,
      }),
    )
    .output(ReleaseEventSeriesForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReleaseEventSeriesId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fields?': ReleaseEventSeriesOptionalFieldsSchema,
        'lang?': ContentLanguagePreferenceSchema,
      }),
    )
    .output(ReleaseEventSeriesForApiContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiReleaseEventSeriesId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'notes?': 'string',
        'hardDelete?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReleaseEventSeriesIdForEdit: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ReleaseEventSeriesForEditForApiContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReleaseEvents: t.procedure
    .input(
      type({
        'query?': 'string',
        'nameMatchMode?': NameMatchModeSchema,
        'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'afterDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'beforeDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'category?': EventCategorySchema,
        'userCollectionId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'tagId[]?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'childTags?': 'boolean',
        'artistId[]?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'childVoicebanks?': 'boolean',
        'includeMembers?': 'boolean',
        'status?': EntryStatusSchema,
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'getTotalCount?': 'boolean',
        'sort?': EventSortRuleSchema,
        'fields?': ReleaseEventOptionalFieldsSchema,
        'lang?': ContentLanguagePreferenceSchema,
        'sortDirection?': SortDirectionSchema,
      }),
    )
    .output(ReleaseEventForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReleaseEventsNames: t.procedure
    .input(
      type({
        'query?': 'string',
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReleaseEventsEventIdAlbums: t.procedure
    .input(
      type({
        eventId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fields?': AlbumOptionalFieldsSchema,
        'lang?': ContentLanguagePreferenceSchema,
      }),
    )
    .output(type(AlbumForApiContractSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReleaseEventsEventIdPublishedSongs: t.procedure
    .input(
      type({
        eventId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fields?': SongOptionalFieldsSchema,
        'lang?': ContentLanguagePreferenceSchema,
      }),
    )
    .output(type(SongForApiContractSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReleaseEventsEventIdReports: t.procedure
    .input(
      type({
        eventId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'reportType?': EventReportTypeSchema,
        'notes?': 'string',
        'versionNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReleaseEventsId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fields?': ReleaseEventOptionalFieldsSchema,
        'lang?': ContentLanguagePreferenceSchema,
      }),
    )
    .output(ReleaseEventForApiContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiReleaseEventsId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'notes?': 'string',
        'hardDelete?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiResourcesCultureCode: t.procedure
    .input(type({ cultureCode: 'string', 'setNames[]?': 'string[]' }))
    .output(type({ '[string]': type({ '[string]': 'string' }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSongLists: t.procedure
    .input(SongListForEditForApiContractSchema)
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSongListsCommentsCommentId: t.procedure
    .input(
      type({
        commentId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'author?': UserForApiContractSchema,
        'authorName?': 'string | null',
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'entry?': EntryForApiContractSchema,
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'message?': 'string | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSongListsCommentsCommentId: t.procedure
    .input(type({ commentId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongListsFeatured: t.procedure
    .input(
      type({
        'query?': 'string',
        'tagId[]?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'childTags?': 'boolean',
        'nameMatchMode?': NameMatchModeSchema,
        'featuredCategory?': SongListFeaturedCategorySchema,
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'getTotalCount?': 'boolean',
        'sort?': SongListSortRuleSchema,
        'fields?': SongListOptionalFieldsSchema,
        'lang?': ContentLanguagePreferenceSchema,
      }),
    )
    .output(SongListForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongListsFeaturedNames: t.procedure
    .input(
      type({
        'query?': 'string',
        'nameMatchMode?': NameMatchModeSchema,
        'featuredCategory?': SongListFeaturedCategorySchema,
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSongListsId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'notes?': 'string',
        'hardDelete?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongListsListIdComments: t.procedure
    .input(type({ listId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(CommentForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSongListsListIdComments: t.procedure
    .input(
      type({
        listId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'author?': UserForApiContractSchema,
        'authorName?': 'string | null',
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'entry?': EntryForApiContractSchema,
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'message?': 'string | null',
      }),
    )
    .output(CommentForApiContractSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongListsListIdSongs: t.procedure
    .input(
      type({
        listId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'query?': 'string',
        'songTypes?': 'string',
        'pvServices?': PVServicesSchema,
        'tagId[]?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'artistId[]?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'childVoicebanks?': 'boolean',
        'advancedFilters?': type(AdvancedSearchFilterParamsSchema).array(),
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'getTotalCount?': 'boolean',
        'sort?': SongSortRuleSchema,
        'nameMatchMode?': NameMatchModeSchema,
        'fields?': SongOptionalFieldsSchema,
        'lang?': ContentLanguagePreferenceSchema,
      }),
    )
    .output(SongInListForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongs: t.procedure
    .input(
      type({
        'query?': 'string',
        'songTypes?': 'string',
        'afterDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'beforeDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'tagName[]?': 'string[]',
        'tagId[]?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'childTags?': 'boolean',
        'unifyTypesAndTags?': 'boolean',
        'artistId[]?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'artistParticipationStatus?': ArtistAlbumParticipationStatusSchema,
        'childVoicebanks?': 'boolean',
        'includeMembers?': 'boolean',
        'onlyWithPvs?': 'boolean',
        'pvServices?': PVServicesSchema,
        'since?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'minScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'userCollectionId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'releaseEventId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'parentSongId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'status?': EntryStatusSchema,
        'advancedFilters?': type(AdvancedSearchFilterParamsSchema).array(),
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'getTotalCount?': 'boolean',
        'sort?': SongSortRuleSchema,
        'preferAccurateMatches?': 'boolean',
        'nameMatchMode?': NameMatchModeSchema,
        'fields?': SongOptionalFieldsSchema,
        'lang?': ContentLanguagePreferenceSchema,
        'minMilliBpm?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxMilliBpm?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'minLength?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxLength?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(SongForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongsByPv: t.procedure
    .input(
      type({
        'pvService?': PVServiceSchema,
        'pvId?': 'string',
        'fields?': SongOptionalFieldsSchema,
        'lang?': ContentLanguagePreferenceSchema,
      }),
    )
    .output(SongForApiContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSongsCommentsCommentId: t.procedure
    .input(
      type({
        commentId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'author?': UserForApiContractSchema,
        'authorName?': 'string | null',
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'entry?': EntryForApiContractSchema,
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'message?': 'string | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSongsCommentsCommentId: t.procedure
    .input(type({ commentId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongsHighlighted: t.procedure
    .input(
      type({
        'languagePreference?': ContentLanguagePreferenceSchema,
        'fields?': SongOptionalFieldsSchema,
      }),
    )
    .output(type(SongForApiContractSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongsLyricsLyricsId: t.procedure
    .input(type({ lyricsId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(LyricsForSongContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongsNames: t.procedure
    .input(
      type({
        'query?': 'string',
        'nameMatchMode?': NameMatchModeSchema,
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongsTopRated: t.procedure
    .input(
      type({
        'durationHours?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'filterBy?': TopSongsDateFilterTypeSchema,
        'vocalist?': SongVocalistSelectionSchema,
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fields?': SongOptionalFieldsSchema,
        'languagePreference?': ContentLanguagePreferenceSchema,
      }),
    )
    .output(type(SongForApiContractSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongsId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fields?': SongOptionalFieldsSchema,
        'lang?': ContentLanguagePreferenceSchema,
      }),
    )
    .output(SongForApiContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSongsId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'notes?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongsIdComments: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type(CommentForApiContractSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSongsIdComments: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'author?': UserForApiContractSchema,
        'authorName?': 'string | null',
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'entry?': EntryForApiContractSchema,
        'message?': 'string | null',
      }),
    )
    .output(CommentForApiContractSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongsIdDerived: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fields?': SongOptionalFieldsSchema,
        'lang?': ContentLanguagePreferenceSchema,
      }),
    )
    .output(type(SongForApiContractSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongsIdRatings: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'userFields?': UserOptionalFieldsSchema,
        'lang?': ContentLanguagePreferenceSchema,
      }),
    )
    .output(type(RatedSongForUserForApiContractSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSongsIdRatings: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'rating?': SongVoteRatingSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongsIdRelated: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fields?': SongOptionalFieldsSchema,
        'lang?': ContentLanguagePreferenceSchema,
      }),
    )
    .output(RelatedSongsContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTags: t.procedure
    .input(
      type({
        'query?': 'string',
        'allowChildren?': 'boolean',
        'categoryName?': 'string',
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'getTotalCount?': 'boolean',
        'nameMatchMode?': NameMatchModeSchema,
        'sort?': TagSortRuleSchema,
        'preferAccurateMatches?': 'boolean',
        'fields?': TagOptionalFieldsSchema,
        'lang?': ContentLanguagePreferenceSchema,
        'target?': TagTargetTypesSchema,
      }),
    )
    .output(TagForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTags: t.procedure
    .input(type({ 'name?': 'string' }))
    .output(TagBaseContractSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTagsByNameName: t.procedure
    .input(
      type({
        name: 'string',
        'fields?': TagOptionalFieldsSchema,
        'lang?': ContentLanguagePreferenceSchema,
      }),
    )
    .output(TagForApiContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTagsCategoryNames: t.procedure
    .input(type({ 'query?': 'string', 'nameMatchMode?': NameMatchModeSchema }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTagsCommentsCommentId: t.procedure
    .input(
      type({
        commentId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'author?': UserForApiContractSchema,
        'authorName?': 'string | null',
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'entry?': EntryForApiContractSchema,
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'message?': 'string | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTagsCommentsCommentId: t.procedure
    .input(type({ commentId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTagsNames: t.procedure
    .input(
      type({
        'query?': 'string',
        'allowAliases?': 'boolean',
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTagsTop: t.procedure
    .input(
      type({
        'categoryName?': 'string',
        'entryType?': EntryTypeSchema,
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'lang?': ContentLanguagePreferenceSchema,
      }),
    )
    .output(type(TagBaseContractSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTagsId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fields?': TagOptionalFieldsSchema,
        'lang?': ContentLanguagePreferenceSchema,
      }),
    )
    .output(TagForApiContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTagsId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'notes?': 'string',
        'hardDelete?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTagsTagIdChildren: t.procedure
    .input(
      type({
        tagId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fields?': TagOptionalFieldsSchema,
        'lang?': ContentLanguagePreferenceSchema,
      }),
    )
    .output(type(TagForApiContractSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTagsTagIdComments: t.procedure
    .input(type({ tagId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(CommentForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTagsTagIdComments: t.procedure
    .input(
      type({
        tagId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'author?': UserForApiContractSchema,
        'authorName?': 'string | null',
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'entry?': EntryForApiContractSchema,
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'message?': 'string | null',
      }),
    )
    .output(CommentForApiContractSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTagsTagIdReports: t.procedure
    .input(
      type({
        tagId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'reportType?': TagReportTypeSchema,
        'notes?': 'string',
        'versionNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsers: t.procedure
    .input(
      type({
        'query?': 'string',
        'groups?': UserGroupIdSchema,
        'joinDateAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'joinDateBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'nameMatchMode?': NameMatchModeSchema,
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'getTotalCount?': 'boolean',
        'sort?': UserSortRuleSchema,
        'includeDisabled?': 'boolean',
        'onlyVerified?': 'boolean',
        'knowsLanguage?': 'string',
        'fields?': UserOptionalFieldsSchema,
      }),
    )
    .output(UserForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersCurrent: t.procedure
    .input(type({ 'fields?': UserOptionalFieldsSchema }))
    .output(UserForApiContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersCurrentAlbumCollectionStatusesAlbumId: t.procedure
    .input(type({ albumId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(AlbumForUserForApiContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersCurrentAlbumsAlbumId: t.procedure
    .input(
      type({
        albumId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'collectionStatus?': PurchaseStatusSchema,
        'mediaType?': MediaTypeSchema,
        'rating?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersCurrentFollowedArtistsArtistId: t.procedure
    .input(type({ artistId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ArtistForUserForApiContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersCurrentFollowedTagsTagId: t.procedure
    .input(type({ tagId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersCurrentFollowedTagsTagId: t.procedure
    .input(type({ tagId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersCurrentRatedSongsSongId: t.procedure
    .input(type({ songId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(SongVoteRatingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersCurrentRefreshEntryEdit: t.procedure
    .input(
      type({
        'entryType?': EntryTypeSchema,
        'entryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(EntryEditDataContractSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersCurrentSongTagsSongId: t.procedure
    .input(type({ songId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersMessagesMessageId: t.procedure
    .input(type({ messageId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(UserMessageContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersNames: t.procedure
    .input(
      type({
        'query?': 'string',
        'nameMatchMode?': NameMatchModeSchema,
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'includeDisabled?': 'boolean',
      }),
    )
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersProfileCommentsCommentId: t.procedure
    .input(
      type({
        commentId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'author?': UserForApiContractSchema,
        'authorName?': 'string | null',
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'entry?': EntryForApiContractSchema,
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'message?': 'string | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersProfileCommentsCommentId: t.procedure
    .input(type({ commentId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fields?': UserOptionalFieldsSchema,
      }),
    )
    .output(UserForApiContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersIdAlbumCollectionStatusesAlbumId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        albumId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(AlbumForUserForApiContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersIdAlbums: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'query?': 'string',
        'tagId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'tag?': 'string',
        'artistId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'purchaseStatuses?': PurchaseStatusesSchema,
        'releaseEventId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'albumTypes?': DiscTypeSchema,
        'advancedFilters?': type(AdvancedSearchFilterParamsSchema).array(),
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'getTotalCount?': 'boolean',
        'sort?': AlbumSortRuleSchema,
        'nameMatchMode?': NameMatchModeSchema,
        'fields?': AlbumOptionalFieldsSchema,
        'lang?': ContentLanguagePreferenceSchema,
        'mediaType?': MediaTypeSchema,
      }),
    )
    .output(AlbumForUserForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersIdEvents: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'relationshipType?': UserEventRelationshipTypeSchema,
      }),
    )
    .output(type(ReleaseEventForApiContractSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersIdFollowedArtists: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'query?': 'string',
        'tagId[]?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'artistType?': ArtistTypeSchema,
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'getTotalCount?': 'boolean',
        'sort?': ArtistSortRuleSchema,
        'nameMatchMode?': NameMatchModeSchema,
        'fields?': ArtistOptionalFieldsSchema,
        'lang?': ContentLanguagePreferenceSchema,
      }),
    )
    .output(ArtistForUserForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersIdFollowedArtistsArtistId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        artistId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(ArtistForUserForApiContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersIdMessages: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'inbox?': UserInboxTypeSchema,
        'unread?': 'boolean',
        'anotherUserId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'getTotalCount?': 'boolean',
      }),
    )
    .output(UserMessageContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersIdMessages: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'body?': 'string | null',
        'createdFormatted?': 'string | null',
        'highPriority?': 'boolean',
        'inbox?': UserInboxTypeSchema,
        'read?': 'boolean',
        'receiver?': UserForApiContractSchema,
        'sender?': UserForApiContractSchema,
        'subject?': 'string | null',
      }),
    )
    .output(UserMessageContractSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersIdMessages: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'messageId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersIdProfileComments: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'getTotalCount?': 'boolean',
      }),
    )
    .output(CommentForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersIdProfileComments: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'author?': UserForApiContractSchema,
        'authorName?': 'string | null',
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'entry?': EntryForApiContractSchema,
        'message?': 'string | null',
      }),
    )
    .output(CommentForApiContractSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersIdRatedSongs: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'query?': 'string',
        'tagName?': 'string',
        'tagId[]?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'artistId[]?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'childVoicebanks?': 'boolean',
        'artistGrouping?': LogicalGroupingSchema,
        'rating?': SongVoteRatingSchema,
        'songListId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'groupByRating?': 'boolean',
        'pvServices?': PVServicesSchema,
        'advancedFilters?': type(AdvancedSearchFilterParamsSchema).array(),
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'getTotalCount?': 'boolean',
        'sort?': RatedSongForUserSortRuleSchema,
        'nameMatchMode?': NameMatchModeSchema,
        'fields?': SongOptionalFieldsSchema,
        'lang?': ContentLanguagePreferenceSchema,
      }),
    )
    .output(RatedSongForUserForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersIdRatedSongsSongId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        songId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(SongVoteRatingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersIdReports: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'reason?': 'string | null',
        'reportType?': UserReportTypeSchema,
      }),
    )
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersIdSettingsSettingName: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        settingName: 'string',
        body: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersIdSongLists: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'query?': 'string',
        'tagId[]?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'childTags?': 'boolean',
        'nameMatchMode?': NameMatchModeSchema,
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'getTotalCount?': 'boolean',
        'sort?': SongListSortRuleSchema,
        'fields?': SongListOptionalFieldsSchema,
      }),
    )
    .output(SongListForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiVenues: t.procedure
    .input(
      type({
        'query?': 'string',
        'fields?': VenueOptionalFieldsSchema,
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'getTotalCount?': 'boolean',
        'nameMatchMode?': NameMatchModeSchema,
        'lang?': ContentLanguagePreferenceSchema,
        'sortRule?': VenueSortRuleSchema,
        'latitude?': 'number',
        'longitude?': 'number',
        'radius?': 'number',
        'distanceUnit?': DistanceUnitSchema,
      }),
    )
    .output(VenueForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiVenuesId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'notes?': 'string',
        'hardDelete?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiVenuesIdReports: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'reportType?': VenueReportTypeSchema,
        'notes?': 'string',
        'versionNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
