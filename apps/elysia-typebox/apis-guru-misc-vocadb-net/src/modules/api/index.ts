import { Elysia, t } from 'elysia'
import {
  ActivityEntryForApiContractSchema,
  ActivityEntryForApiContractPartialFindResultSchema,
  AdvancedFilterTypeSchema,
  AdvancedSearchFilterParamsSchema,
  AlbumContractSchema,
  AlbumDiscPropertiesContractSchema,
  AlbumForApiContractSchema,
  AlbumForApiContractPartialFindResultSchema,
  AlbumForUserForApiContractSchema,
  AlbumForUserForApiContractPartialFindResultSchema,
  AlbumIdentifierContractSchema,
  AlbumReviewContractSchema,
  ArchivedObjectVersionForApiContractSchema,
  ArchivedWebLinkContractSchema,
  ArtistCategoriesSchema,
  ArtistContractSchema,
  ArtistEventRolesSchema,
  ArtistForAlbumForApiContractSchema,
  ArtistForApiContractSchema,
  ArtistForApiContractPartialFindResultSchema,
  ArtistForArtistForApiContractSchema,
  ArtistForEventContractSchema,
  ArtistForSongContractSchema,
  ArtistForUserForApiContractSchema,
  ArtistForUserForApiContractPartialFindResultSchema,
  ArtistLinkTypeSchema,
  ArtistRelationsForApiSchema,
  ArtistRolesSchema,
  ArtistTypeSchema,
  CommentForApiContractSchema,
  CommentForApiContractPartialFindResultSchema,
  ContentLanguageSelectionSchema,
  CreateReportModelSchema,
  DiscMediaTypeSchema,
  DiscTypeSchema,
  DiscussionFolderContractSchema,
  DiscussionTopicContractSchema,
  DiscussionTopicContractPartialFindResultSchema,
  EnglishTranslatedStringContractSchema,
  EntryEditDataContractSchema,
  EntryEditEventSchema,
  EntryForApiContractSchema,
  EntryForApiContractPartialFindResultSchema,
  EntryStatusSchema,
  EntryThumbForApiContractSchema,
  EntryTypeSchema,
  EventCategorySchema,
  LocalizedStringContractSchema,
  LocalizedStringWithIdContractSchema,
  LyricsForSongContractSchema,
  MediaTypeSchema,
  OldUsernameContractSchema,
  OptionalDateTimeContractSchema,
  OptionalGeoPointContractSchema,
  PVContractSchema,
  PVExtendedMetadataSchema,
  PVForSongContractSchema,
  PVForSongContractPartialFindResultSchema,
  PVServiceSchema,
  PVServicesSchema,
  PVTypeSchema,
  PurchaseStatusSchema,
  RatedSongForUserForApiContractSchema,
  RatedSongForUserForApiContractPartialFindResultSchema,
  RelatedSongsContractSchema,
  ReleaseEventContractSchema,
  ReleaseEventForApiContractSchema,
  ReleaseEventForApiContractPartialFindResultSchema,
  ReleaseEventSeriesContractSchema,
  ReleaseEventSeriesForApiContractSchema,
  ReleaseEventSeriesForApiContractPartialFindResultSchema,
  ReleaseEventSeriesForEditForApiContractSchema,
  SongContractSchema,
  SongForApiContractSchema,
  SongForApiContractPartialFindResultSchema,
  SongInAlbumForApiContractSchema,
  SongInListEditContractSchema,
  SongInListForApiContractSchema,
  SongInListForApiContractPartialFindResultSchema,
  SongListBaseContractSchema,
  SongListFeaturedCategorySchema,
  SongListForApiContractSchema,
  SongListForApiContractPartialFindResultSchema,
  SongListForEditForApiContractSchema,
  SongRatingContractSchema,
  SongTypeSchema,
  SongVoteRatingSchema,
  TagBaseContractSchema,
  TagForApiContractSchema,
  TagForApiContractPartialFindResultSchema,
  TagUsageForApiContractSchema,
  TranslationTypeSchema,
  UserForApiContractSchema,
  UserForApiContractPartialFindResultSchema,
  UserGroupIdSchema,
  UserInboxTypeSchema,
  UserKnownLanguageContractSchema,
  UserLanguageProficiencySchema,
  UserMessageContractSchema,
  UserMessageContractPartialFindResultSchema,
  UserReportTypeSchema,
  VenueContractSchema,
  VenueForApiContractSchema,
  VenueForApiContractPartialFindResultSchema,
  WebLinkCategorySchema,
  WebLinkContractSchema,
  WebLinkForApiContractSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    ActivityEntryForApiContract: ActivityEntryForApiContractSchema,
    ActivityEntryForApiContractPartialFindResult:
      ActivityEntryForApiContractPartialFindResultSchema,
    AdvancedFilterType: AdvancedFilterTypeSchema,
    AdvancedSearchFilterParams: AdvancedSearchFilterParamsSchema,
    AlbumContract: AlbumContractSchema,
    AlbumDiscPropertiesContract: AlbumDiscPropertiesContractSchema,
    AlbumForApiContract: AlbumForApiContractSchema,
    AlbumForApiContractPartialFindResult: AlbumForApiContractPartialFindResultSchema,
    AlbumForUserForApiContract: AlbumForUserForApiContractSchema,
    AlbumForUserForApiContractPartialFindResult: AlbumForUserForApiContractPartialFindResultSchema,
    AlbumIdentifierContract: AlbumIdentifierContractSchema,
    AlbumReviewContract: AlbumReviewContractSchema,
    ArchivedObjectVersionForApiContract: ArchivedObjectVersionForApiContractSchema,
    ArchivedWebLinkContract: ArchivedWebLinkContractSchema,
    ArtistCategories: ArtistCategoriesSchema,
    ArtistContract: ArtistContractSchema,
    ArtistEventRoles: ArtistEventRolesSchema,
    ArtistForAlbumForApiContract: ArtistForAlbumForApiContractSchema,
    ArtistForApiContract: ArtistForApiContractSchema,
    ArtistForApiContractPartialFindResult: ArtistForApiContractPartialFindResultSchema,
    ArtistForArtistForApiContract: ArtistForArtistForApiContractSchema,
    ArtistForEventContract: ArtistForEventContractSchema,
    ArtistForSongContract: ArtistForSongContractSchema,
    ArtistForUserForApiContract: ArtistForUserForApiContractSchema,
    ArtistForUserForApiContractPartialFindResult:
      ArtistForUserForApiContractPartialFindResultSchema,
    ArtistLinkType: ArtistLinkTypeSchema,
    ArtistRelationsForApi: ArtistRelationsForApiSchema,
    ArtistRoles: ArtistRolesSchema,
    ArtistType: ArtistTypeSchema,
    CommentForApiContract: CommentForApiContractSchema,
    CommentForApiContractPartialFindResult: CommentForApiContractPartialFindResultSchema,
    ContentLanguageSelection: ContentLanguageSelectionSchema,
    CreateReportModel: CreateReportModelSchema,
    DiscMediaType: DiscMediaTypeSchema,
    DiscType: DiscTypeSchema,
    DiscussionFolderContract: DiscussionFolderContractSchema,
    DiscussionTopicContract: DiscussionTopicContractSchema,
    DiscussionTopicContractPartialFindResult: DiscussionTopicContractPartialFindResultSchema,
    EnglishTranslatedStringContract: EnglishTranslatedStringContractSchema,
    EntryEditDataContract: EntryEditDataContractSchema,
    EntryEditEvent: EntryEditEventSchema,
    EntryForApiContract: EntryForApiContractSchema,
    EntryForApiContractPartialFindResult: EntryForApiContractPartialFindResultSchema,
    EntryStatus: EntryStatusSchema,
    EntryThumbForApiContract: EntryThumbForApiContractSchema,
    EntryType: EntryTypeSchema,
    EventCategory: EventCategorySchema,
    LocalizedStringContract: LocalizedStringContractSchema,
    LocalizedStringWithIdContract: LocalizedStringWithIdContractSchema,
    LyricsForSongContract: LyricsForSongContractSchema,
    MediaType: MediaTypeSchema,
    OldUsernameContract: OldUsernameContractSchema,
    OptionalDateTimeContract: OptionalDateTimeContractSchema,
    OptionalGeoPointContract: OptionalGeoPointContractSchema,
    PVContract: PVContractSchema,
    PVExtendedMetadata: PVExtendedMetadataSchema,
    PVForSongContract: PVForSongContractSchema,
    PVForSongContractPartialFindResult: PVForSongContractPartialFindResultSchema,
    PVService: PVServiceSchema,
    PVServices: PVServicesSchema,
    PVType: PVTypeSchema,
    PurchaseStatus: PurchaseStatusSchema,
    RatedSongForUserForApiContract: RatedSongForUserForApiContractSchema,
    RatedSongForUserForApiContractPartialFindResult:
      RatedSongForUserForApiContractPartialFindResultSchema,
    RelatedSongsContract: RelatedSongsContractSchema,
    ReleaseEventContract: ReleaseEventContractSchema,
    ReleaseEventForApiContract: ReleaseEventForApiContractSchema,
    ReleaseEventForApiContractPartialFindResult: ReleaseEventForApiContractPartialFindResultSchema,
    ReleaseEventSeriesContract: ReleaseEventSeriesContractSchema,
    ReleaseEventSeriesForApiContract: ReleaseEventSeriesForApiContractSchema,
    ReleaseEventSeriesForApiContractPartialFindResult:
      ReleaseEventSeriesForApiContractPartialFindResultSchema,
    ReleaseEventSeriesForEditForApiContract: ReleaseEventSeriesForEditForApiContractSchema,
    SongContract: SongContractSchema,
    SongForApiContract: SongForApiContractSchema,
    SongForApiContractPartialFindResult: SongForApiContractPartialFindResultSchema,
    SongInAlbumForApiContract: SongInAlbumForApiContractSchema,
    SongInListEditContract: SongInListEditContractSchema,
    SongInListForApiContract: SongInListForApiContractSchema,
    SongInListForApiContractPartialFindResult: SongInListForApiContractPartialFindResultSchema,
    SongListBaseContract: SongListBaseContractSchema,
    SongListFeaturedCategory: SongListFeaturedCategorySchema,
    SongListForApiContract: SongListForApiContractSchema,
    SongListForApiContractPartialFindResult: SongListForApiContractPartialFindResultSchema,
    SongListForEditForApiContract: SongListForEditForApiContractSchema,
    SongRatingContract: SongRatingContractSchema,
    SongType: SongTypeSchema,
    SongVoteRating: SongVoteRatingSchema,
    TagBaseContract: TagBaseContractSchema,
    TagForApiContract: TagForApiContractSchema,
    TagForApiContractPartialFindResult: TagForApiContractPartialFindResultSchema,
    TagUsageForApiContract: TagUsageForApiContractSchema,
    TranslationType: TranslationTypeSchema,
    UserForApiContract: UserForApiContractSchema,
    UserForApiContractPartialFindResult: UserForApiContractPartialFindResultSchema,
    UserGroupId: UserGroupIdSchema,
    UserInboxType: UserInboxTypeSchema,
    UserKnownLanguageContract: UserKnownLanguageContractSchema,
    UserLanguageProficiency: UserLanguageProficiencySchema,
    UserMessageContract: UserMessageContractSchema,
    UserMessageContractPartialFindResult: UserMessageContractPartialFindResultSchema,
    UserReportType: UserReportTypeSchema,
    VenueContract: VenueContractSchema,
    VenueForApiContract: VenueForApiContractSchema,
    VenueForApiContractPartialFindResult: VenueForApiContractPartialFindResultSchema,
    WebLinkCategory: WebLinkCategorySchema,
    WebLinkContract: WebLinkContractSchema,
    WebLinkForApiContract: WebLinkForApiContractSchema,
  })
  .get('/api/activityEntries', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiActivityEntriesQuery,
    response: { 200: 'ActivityEntryForApiContractPartialFindResult' },
    detail: { tags: ['ActivityEntryApi'], operationId: 'getApiActivityEntries' },
  })
  .get('/api/albums', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiAlbumsQuery,
    response: { 200: 'AlbumForApiContractPartialFindResult' },
    detail: { tags: ['AlbumApi'], operationId: 'getApiAlbums' },
  })
  .post('/api/albums/comments/:commentId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiAlbumsCommentsByCommentIdParams,
    body: 'CommentForApiContract',
    response: { 200: t.Void() },
    detail: { tags: ['AlbumApi'], operationId: 'postApiAlbumsCommentsByCommentId' },
  })
  .delete('/api/albums/comments/:commentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiAlbumsCommentsByCommentIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['AlbumApi'], operationId: 'deleteApiAlbumsCommentsByCommentId' },
  })
  .get('/api/albums/names', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiAlbumsNamesQuery,
    response: { 200: ApiModel.getApiAlbumsNamesResponse200 },
    detail: { tags: ['AlbumApi'], operationId: 'getApiAlbumsNames' },
  })
  .get('/api/albums/new', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiAlbumsNewQuery,
    response: { 200: ApiModel.getApiAlbumsNewResponse200 },
    detail: { tags: ['AlbumApi'], operationId: 'getApiAlbumsNew' },
  })
  .get('/api/albums/top', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiAlbumsTopQuery,
    response: { 200: ApiModel.getApiAlbumsTopResponse200 },
    detail: { tags: ['AlbumApi'], operationId: 'getApiAlbumsTop' },
  })
  .get('/api/albums/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiAlbumsByIdParams,
    query: ApiModel.getApiAlbumsByIdQuery,
    response: { 200: 'AlbumForApiContract' },
    detail: { tags: ['AlbumApi'], operationId: 'getApiAlbumsById' },
  })
  .delete('/api/albums/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiAlbumsByIdParams,
    query: ApiModel.deleteApiAlbumsByIdQuery,
    response: { 200: t.Void() },
    detail: { tags: ['AlbumApi'], operationId: 'deleteApiAlbumsById' },
  })
  .get('/api/albums/:id/comments', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiAlbumsByIdCommentsParams,
    response: { 200: ApiModel.getApiAlbumsByIdCommentsResponse200 },
    detail: { tags: ['AlbumApi'], operationId: 'getApiAlbumsByIdComments' },
  })
  .post('/api/albums/:id/comments', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiAlbumsByIdCommentsParams,
    body: 'CommentForApiContract',
    response: { 200: 'CommentForApiContract' },
    detail: { tags: ['AlbumApi'], operationId: 'postApiAlbumsByIdComments' },
  })
  .get('/api/albums/:id/reviews', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiAlbumsByIdReviewsParams,
    query: ApiModel.getApiAlbumsByIdReviewsQuery,
    response: { 200: ApiModel.getApiAlbumsByIdReviewsResponse200 },
    detail: { tags: ['AlbumApi'], operationId: 'getApiAlbumsByIdReviews' },
  })
  .post('/api/albums/:id/reviews', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiAlbumsByIdReviewsParams,
    body: 'AlbumReviewContract',
    response: { 200: 'AlbumReviewContract' },
    detail: { tags: ['AlbumApi'], operationId: 'postApiAlbumsByIdReviews' },
  })
  .delete('/api/albums/:id/reviews/:reviewId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiAlbumsByIdReviewsByReviewIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['AlbumApi'], operationId: 'deleteApiAlbumsByIdReviewsByReviewId' },
  })
  .get('/api/albums/:id/tracks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiAlbumsByIdTracksParams,
    query: ApiModel.getApiAlbumsByIdTracksQuery,
    response: { 200: ApiModel.getApiAlbumsByIdTracksResponse200 },
    detail: { tags: ['AlbumApi'], operationId: 'getApiAlbumsByIdTracks' },
  })
  .get('/api/albums/:id/tracks/fields', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiAlbumsByIdTracksFieldsParams,
    query: ApiModel.getApiAlbumsByIdTracksFieldsQuery,
    response: { 200: ApiModel.getApiAlbumsByIdTracksFieldsResponse200 },
    detail: { tags: ['AlbumApi'], operationId: 'getApiAlbumsByIdTracksFields' },
  })
  .get('/api/albums/:id/user-collections', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiAlbumsByIdUserCollectionsParams,
    query: ApiModel.getApiAlbumsByIdUserCollectionsQuery,
    response: { 200: ApiModel.getApiAlbumsByIdUserCollectionsResponse200 },
    detail: { tags: ['AlbumApi'], operationId: 'getApiAlbumsByIdUserCollections' },
  })
  .get('/api/artists', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiArtistsQuery,
    response: { 200: 'ArtistForApiContractPartialFindResult' },
    detail: { tags: ['ArtistApi'], operationId: 'getApiArtists' },
  })
  .post('/api/artists/comments/:commentId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiArtistsCommentsByCommentIdParams,
    body: 'CommentForApiContract',
    response: { 200: t.Void() },
    detail: { tags: ['ArtistApi'], operationId: 'postApiArtistsCommentsByCommentId' },
  })
  .delete('/api/artists/comments/:commentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiArtistsCommentsByCommentIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['ArtistApi'], operationId: 'deleteApiArtistsCommentsByCommentId' },
  })
  .get('/api/artists/names', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiArtistsNamesQuery,
    response: { 200: ApiModel.getApiArtistsNamesResponse200 },
    detail: { tags: ['ArtistApi'], operationId: 'getApiArtistsNames' },
  })
  .get('/api/artists/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiArtistsByIdParams,
    query: ApiModel.getApiArtistsByIdQuery,
    response: { 200: 'ArtistForApiContract' },
    detail: { tags: ['ArtistApi'], operationId: 'getApiArtistsById' },
  })
  .delete('/api/artists/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiArtistsByIdParams,
    query: ApiModel.deleteApiArtistsByIdQuery,
    response: { 200: t.Void() },
    detail: { tags: ['ArtistApi'], operationId: 'deleteApiArtistsById' },
  })
  .get('/api/artists/:id/comments', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiArtistsByIdCommentsParams,
    response: { 200: ApiModel.getApiArtistsByIdCommentsResponse200 },
    detail: { tags: ['ArtistApi'], operationId: 'getApiArtistsByIdComments' },
  })
  .post('/api/artists/:id/comments', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiArtistsByIdCommentsParams,
    body: 'CommentForApiContract',
    response: { 200: 'CommentForApiContract' },
    detail: { tags: ['ArtistApi'], operationId: 'postApiArtistsByIdComments' },
  })
  .get('/api/comments', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiCommentsQuery,
    response: { 200: 'CommentForApiContractPartialFindResult' },
    detail: { tags: ['CommentApi'], operationId: 'getApiComments' },
  })
  .post('/api/discussions/comments/:commentId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiDiscussionsCommentsByCommentIdParams,
    body: 'CommentForApiContract',
    response: { 200: t.Void() },
    detail: { tags: ['DiscussionApi'], operationId: 'postApiDiscussionsCommentsByCommentId' },
  })
  .delete('/api/discussions/comments/:commentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiDiscussionsCommentsByCommentIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['DiscussionApi'], operationId: 'deleteApiDiscussionsCommentsByCommentId' },
  })
  .get('/api/discussions/folders', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiDiscussionsFoldersQuery,
    response: { 200: ApiModel.getApiDiscussionsFoldersResponse200 },
    detail: { tags: ['DiscussionApi'], operationId: 'getApiDiscussionsFolders' },
  })
  .post('/api/discussions/folders', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DiscussionFolderContract',
    response: { 200: 'DiscussionFolderContract' },
    detail: { tags: ['DiscussionApi'], operationId: 'postApiDiscussionsFolders' },
  })
  .get('/api/discussions/folders/:folderId/topics', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiDiscussionsFoldersByFolderIdTopicsParams,
    query: ApiModel.getApiDiscussionsFoldersByFolderIdTopicsQuery,
    response: { 200: ApiModel.getApiDiscussionsFoldersByFolderIdTopicsResponse200 },
    detail: { tags: ['DiscussionApi'], operationId: 'getApiDiscussionsFoldersByFolderIdTopics' },
  })
  .post('/api/discussions/folders/:folderId/topics', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiDiscussionsFoldersByFolderIdTopicsParams,
    body: 'DiscussionTopicContract',
    response: { 200: 'DiscussionTopicContract' },
    detail: { tags: ['DiscussionApi'], operationId: 'postApiDiscussionsFoldersByFolderIdTopics' },
  })
  .get('/api/discussions/topics', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiDiscussionsTopicsQuery,
    response: { 200: 'DiscussionTopicContractPartialFindResult' },
    detail: { tags: ['DiscussionApi'], operationId: 'getApiDiscussionsTopics' },
  })
  .get('/api/discussions/topics/:topicId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiDiscussionsTopicsByTopicIdParams,
    query: ApiModel.getApiDiscussionsTopicsByTopicIdQuery,
    response: { 200: 'DiscussionTopicContract' },
    detail: { tags: ['DiscussionApi'], operationId: 'getApiDiscussionsTopicsByTopicId' },
  })
  .post('/api/discussions/topics/:topicId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiDiscussionsTopicsByTopicIdParams,
    body: 'DiscussionTopicContract',
    response: { 200: t.Void() },
    detail: { tags: ['DiscussionApi'], operationId: 'postApiDiscussionsTopicsByTopicId' },
  })
  .delete('/api/discussions/topics/:topicId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiDiscussionsTopicsByTopicIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['DiscussionApi'], operationId: 'deleteApiDiscussionsTopicsByTopicId' },
  })
  .post('/api/discussions/topics/:topicId/comments', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiDiscussionsTopicsByTopicIdCommentsParams,
    body: 'CommentForApiContract',
    response: { 200: 'CommentForApiContract' },
    detail: { tags: ['DiscussionApi'], operationId: 'postApiDiscussionsTopicsByTopicIdComments' },
  })
  .get('/api/entries', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiEntriesQuery,
    response: { 200: 'EntryForApiContractPartialFindResult' },
    detail: { tags: ['EntryApi'], operationId: 'getApiEntries' },
  })
  .get('/api/entries/names', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiEntriesNamesQuery,
    response: { 200: ApiModel.getApiEntriesNamesResponse200 },
    detail: { tags: ['EntryApi'], operationId: 'getApiEntriesNames' },
  })
  .get('/api/entry-types/:entryType/:subType/tag', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiEntryTypesByEntryTypeBySubTypeTagParams,
    query: ApiModel.getApiEntryTypesByEntryTypeBySubTypeTagQuery,
    response: { 200: 'TagForApiContract' },
    detail: { tags: ['EntryTypesApi'], operationId: 'getApiEntryTypesByEntryTypeBySubTypeTag' },
  })
  .get('/api/pvs/for-songs', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiPvsForSongsQuery,
    response: { 200: 'PVForSongContractPartialFindResult' },
    detail: { tags: ['PVApi'], operationId: 'getApiPvsForSongs' },
  })
  .get('/api/releaseEventSeries', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiReleaseEventSeriesQuery,
    response: { 200: 'ReleaseEventSeriesForApiContractPartialFindResult' },
    detail: { tags: ['ReleaseEventSeriesApi'], operationId: 'getApiReleaseEventSeries' },
  })
  .get('/api/releaseEventSeries/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiReleaseEventSeriesByIdParams,
    query: ApiModel.getApiReleaseEventSeriesByIdQuery,
    response: { 200: 'ReleaseEventSeriesForApiContract' },
    detail: { tags: ['ReleaseEventSeriesApi'], operationId: 'getApiReleaseEventSeriesById' },
  })
  .delete('/api/releaseEventSeries/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiReleaseEventSeriesByIdParams,
    query: ApiModel.deleteApiReleaseEventSeriesByIdQuery,
    response: { 200: t.Void() },
    detail: { tags: ['ReleaseEventSeriesApi'], operationId: 'deleteApiReleaseEventSeriesById' },
  })
  .get('/api/releaseEventSeries/:id/for-edit', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiReleaseEventSeriesByIdForEditParams,
    response: { 200: 'ReleaseEventSeriesForEditForApiContract' },
    detail: { tags: ['ReleaseEventSeriesApi'], operationId: 'getApiReleaseEventSeriesByIdForEdit' },
  })
  .get('/api/releaseEvents', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiReleaseEventsQuery,
    response: { 200: 'ReleaseEventForApiContractPartialFindResult' },
    detail: { tags: ['ReleaseEventApi'], operationId: 'getApiReleaseEvents' },
  })
  .get('/api/releaseEvents/names', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiReleaseEventsNamesQuery,
    response: { 200: ApiModel.getApiReleaseEventsNamesResponse200 },
    detail: { tags: ['ReleaseEventApi'], operationId: 'getApiReleaseEventsNames' },
  })
  .get('/api/releaseEvents/:eventId/albums', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiReleaseEventsByEventIdAlbumsParams,
    query: ApiModel.getApiReleaseEventsByEventIdAlbumsQuery,
    response: { 200: ApiModel.getApiReleaseEventsByEventIdAlbumsResponse200 },
    detail: { tags: ['ReleaseEventApi'], operationId: 'getApiReleaseEventsByEventIdAlbums' },
  })
  .get('/api/releaseEvents/:eventId/published-songs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiReleaseEventsByEventIdPublishedSongsParams,
    query: ApiModel.getApiReleaseEventsByEventIdPublishedSongsQuery,
    response: { 200: ApiModel.getApiReleaseEventsByEventIdPublishedSongsResponse200 },
    detail: {
      tags: ['ReleaseEventApi'],
      operationId: 'getApiReleaseEventsByEventIdPublishedSongs',
    },
  })
  .post('/api/releaseEvents/:eventId/reports', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiReleaseEventsByEventIdReportsParams,
    query: ApiModel.postApiReleaseEventsByEventIdReportsQuery,
    response: { 200: t.Void() },
    detail: { tags: ['ReleaseEventApi'], operationId: 'postApiReleaseEventsByEventIdReports' },
  })
  .get('/api/releaseEvents/:eventId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiReleaseEventsByEventIdParams,
    query: ApiModel.getApiReleaseEventsByEventIdQuery,
    response: { 200: 'ReleaseEventForApiContract' },
    detail: { tags: ['ReleaseEventApi'], operationId: 'getApiReleaseEventsByEventId' },
  })
  .delete('/api/releaseEvents/:eventId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiReleaseEventsByEventIdParams,
    query: ApiModel.deleteApiReleaseEventsByEventIdQuery,
    response: { 200: t.Void() },
    detail: { tags: ['ReleaseEventApi'], operationId: 'deleteApiReleaseEventsByEventId' },
  })
  .get('/api/resources/:cultureCode', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiResourcesByCultureCodeParams,
    query: ApiModel.getApiResourcesByCultureCodeQuery,
    response: { 200: ApiModel.getApiResourcesByCultureCodeResponse200 },
    detail: { tags: ['ResourcesApi'], operationId: 'getApiResourcesByCultureCode' },
  })
  .post('/api/songLists', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SongListForEditForApiContract',
    response: { 200: ApiModel.postApiSongListsResponse200 },
    detail: { tags: ['SongListApi'], operationId: 'postApiSongLists' },
  })
  .post('/api/songLists/comments/:commentId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiSongListsCommentsByCommentIdParams,
    body: 'CommentForApiContract',
    response: { 200: t.Void() },
    detail: { tags: ['SongListApi'], operationId: 'postApiSongListsCommentsByCommentId' },
  })
  .delete('/api/songLists/comments/:commentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiSongListsCommentsByCommentIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['SongListApi'], operationId: 'deleteApiSongListsCommentsByCommentId' },
  })
  .get('/api/songLists/featured', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiSongListsFeaturedQuery,
    response: { 200: 'SongListForApiContractPartialFindResult' },
    detail: { tags: ['SongListApi'], operationId: 'getApiSongListsFeatured' },
  })
  .get('/api/songLists/featured/names', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiSongListsFeaturedNamesQuery,
    response: { 200: ApiModel.getApiSongListsFeaturedNamesResponse200 },
    detail: { tags: ['SongListApi'], operationId: 'getApiSongListsFeaturedNames' },
  })
  .delete('/api/songLists/:listId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiSongListsByListIdParams,
    query: ApiModel.deleteApiSongListsByListIdQuery,
    response: { 200: t.Void() },
    detail: { tags: ['SongListApi'], operationId: 'deleteApiSongListsByListId' },
  })
  .get('/api/songLists/:listId/comments', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiSongListsByListIdCommentsParams,
    response: { 200: 'CommentForApiContractPartialFindResult' },
    detail: { tags: ['SongListApi'], operationId: 'getApiSongListsByListIdComments' },
  })
  .post('/api/songLists/:listId/comments', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiSongListsByListIdCommentsParams,
    body: 'CommentForApiContract',
    response: { 200: 'CommentForApiContract' },
    detail: { tags: ['SongListApi'], operationId: 'postApiSongListsByListIdComments' },
  })
  .get('/api/songLists/:listId/songs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiSongListsByListIdSongsParams,
    query: ApiModel.getApiSongListsByListIdSongsQuery,
    response: { 200: 'SongInListForApiContractPartialFindResult' },
    detail: { tags: ['SongListApi'], operationId: 'getApiSongListsByListIdSongs' },
  })
  .get('/api/songs', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiSongsQuery,
    response: { 200: 'SongForApiContractPartialFindResult' },
    detail: { tags: ['SongApi'], operationId: 'getApiSongs' },
  })
  .get('/api/songs/byPv', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiSongsByPvQuery,
    response: { 200: 'SongForApiContract' },
    detail: { tags: ['SongApi'], operationId: 'getApiSongsByPv' },
  })
  .post('/api/songs/comments/:commentId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiSongsCommentsByCommentIdParams,
    body: 'CommentForApiContract',
    response: { 200: t.Void() },
    detail: { tags: ['SongApi'], operationId: 'postApiSongsCommentsByCommentId' },
  })
  .delete('/api/songs/comments/:commentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiSongsCommentsByCommentIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['SongApi'], operationId: 'deleteApiSongsCommentsByCommentId' },
  })
  .get('/api/songs/highlighted', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiSongsHighlightedQuery,
    response: { 200: ApiModel.getApiSongsHighlightedResponse200 },
    detail: { tags: ['SongApi'], operationId: 'getApiSongsHighlighted' },
  })
  .get('/api/songs/lyrics/:lyricsId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiSongsLyricsByLyricsIdParams,
    response: { 200: 'LyricsForSongContract' },
    detail: { tags: ['SongApi'], operationId: 'getApiSongsLyricsByLyricsId' },
  })
  .get('/api/songs/names', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiSongsNamesQuery,
    response: { 200: ApiModel.getApiSongsNamesResponse200 },
    detail: { tags: ['SongApi'], operationId: 'getApiSongsNames' },
  })
  .get('/api/songs/top-rated', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiSongsTopRatedQuery,
    response: { 200: ApiModel.getApiSongsTopRatedResponse200 },
    detail: { tags: ['SongApi'], operationId: 'getApiSongsTopRated' },
  })
  .get('/api/songs/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiSongsByIdParams,
    query: ApiModel.getApiSongsByIdQuery,
    response: { 200: 'SongForApiContract' },
    detail: { tags: ['SongApi'], operationId: 'getApiSongsById' },
  })
  .delete('/api/songs/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiSongsByIdParams,
    query: ApiModel.deleteApiSongsByIdQuery,
    response: { 200: t.Void() },
    detail: { tags: ['SongApi'], operationId: 'deleteApiSongsById' },
  })
  .get('/api/songs/:id/comments', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiSongsByIdCommentsParams,
    response: { 200: ApiModel.getApiSongsByIdCommentsResponse200 },
    detail: { tags: ['SongApi'], operationId: 'getApiSongsByIdComments' },
  })
  .post('/api/songs/:id/comments', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiSongsByIdCommentsParams,
    body: 'CommentForApiContract',
    response: { 200: 'CommentForApiContract' },
    detail: { tags: ['SongApi'], operationId: 'postApiSongsByIdComments' },
  })
  .get('/api/songs/:id/derived', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiSongsByIdDerivedParams,
    query: ApiModel.getApiSongsByIdDerivedQuery,
    response: { 200: ApiModel.getApiSongsByIdDerivedResponse200 },
    detail: { tags: ['SongApi'], operationId: 'getApiSongsByIdDerived' },
  })
  .get('/api/songs/:id/ratings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiSongsByIdRatingsParams,
    query: ApiModel.getApiSongsByIdRatingsQuery,
    response: { 200: ApiModel.getApiSongsByIdRatingsResponse200 },
    detail: { tags: ['SongApi'], operationId: 'getApiSongsByIdRatings' },
  })
  .post('/api/songs/:id/ratings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiSongsByIdRatingsParams,
    body: 'SongRatingContract',
    response: { 200: t.Void() },
    detail: { tags: ['SongApi'], operationId: 'postApiSongsByIdRatings' },
  })
  .get('/api/songs/:id/related', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiSongsByIdRelatedParams,
    query: ApiModel.getApiSongsByIdRelatedQuery,
    response: { 200: 'RelatedSongsContract' },
    detail: { tags: ['SongApi'], operationId: 'getApiSongsByIdRelated' },
  })
  .get('/api/tags', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiTagsQuery,
    response: { 200: 'TagForApiContractPartialFindResult' },
    detail: { tags: ['TagApi'], operationId: 'getApiTags' },
  })
  .post('/api/tags', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiTagsQuery,
    response: { 200: 'TagBaseContract' },
    detail: { tags: ['TagApi'], operationId: 'postApiTags' },
  })
  .get('/api/tags/byName/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiTagsByNameByNameParams,
    query: ApiModel.getApiTagsByNameByNameQuery,
    response: { 200: 'TagForApiContract' },
    detail: { tags: ['TagApi'], operationId: 'getApiTagsByNameByName' },
  })
  .get('/api/tags/categoryNames', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiTagsCategoryNamesQuery,
    response: { 200: ApiModel.getApiTagsCategoryNamesResponse200 },
    detail: { tags: ['TagApi'], operationId: 'getApiTagsCategoryNames' },
  })
  .post('/api/tags/comments/:commentId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiTagsCommentsByCommentIdParams,
    body: 'CommentForApiContract',
    response: { 200: t.Void() },
    detail: { tags: ['TagApi'], operationId: 'postApiTagsCommentsByCommentId' },
  })
  .delete('/api/tags/comments/:commentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiTagsCommentsByCommentIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['TagApi'], operationId: 'deleteApiTagsCommentsByCommentId' },
  })
  .get('/api/tags/names', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiTagsNamesQuery,
    response: { 200: ApiModel.getApiTagsNamesResponse200 },
    detail: { tags: ['TagApi'], operationId: 'getApiTagsNames' },
  })
  .get('/api/tags/top', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiTagsTopQuery,
    response: { 200: ApiModel.getApiTagsTopResponse200 },
    detail: { tags: ['TagApi'], operationId: 'getApiTagsTop' },
  })
  .get('/api/tags/:tagId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiTagsByTagIdParams,
    query: ApiModel.getApiTagsByTagIdQuery,
    response: { 200: 'TagForApiContract' },
    detail: { tags: ['TagApi'], operationId: 'getApiTagsByTagId' },
  })
  .delete('/api/tags/:tagId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiTagsByTagIdParams,
    query: ApiModel.deleteApiTagsByTagIdQuery,
    response: { 200: t.Void() },
    detail: { tags: ['TagApi'], operationId: 'deleteApiTagsByTagId' },
  })
  .get('/api/tags/:tagId/children', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiTagsByTagIdChildrenParams,
    query: ApiModel.getApiTagsByTagIdChildrenQuery,
    response: { 200: ApiModel.getApiTagsByTagIdChildrenResponse200 },
    detail: { tags: ['TagApi'], operationId: 'getApiTagsByTagIdChildren' },
  })
  .get('/api/tags/:tagId/comments', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiTagsByTagIdCommentsParams,
    response: { 200: 'CommentForApiContractPartialFindResult' },
    detail: { tags: ['TagApi'], operationId: 'getApiTagsByTagIdComments' },
  })
  .post('/api/tags/:tagId/comments', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiTagsByTagIdCommentsParams,
    body: 'CommentForApiContract',
    response: { 200: 'CommentForApiContract' },
    detail: { tags: ['TagApi'], operationId: 'postApiTagsByTagIdComments' },
  })
  .post('/api/tags/:tagId/reports', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiTagsByTagIdReportsParams,
    query: ApiModel.postApiTagsByTagIdReportsQuery,
    response: { 200: t.Void() },
    detail: { tags: ['TagApi'], operationId: 'postApiTagsByTagIdReports' },
  })
  .get('/api/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiUsersQuery,
    response: { 200: 'UserForApiContractPartialFindResult' },
    detail: { tags: ['UserApi'], operationId: 'getApiUsers' },
  })
  .get('/api/users/current', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiUsersCurrentQuery,
    response: { 200: 'UserForApiContract' },
    detail: { tags: ['UserApi'], operationId: 'getApiUsersCurrent' },
  })
  .get('/api/users/current/album-collection-statuses/:albumId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiUsersCurrentAlbumCollectionStatusesByAlbumIdParams,
    response: { 200: 'AlbumForUserForApiContract' },
    detail: {
      tags: ['UserApi'],
      operationId: 'getApiUsersCurrentAlbumCollectionStatusesByAlbumId',
    },
  })
  .post('/api/users/current/albums/:albumId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiUsersCurrentAlbumsByAlbumIdParams,
    query: ApiModel.postApiUsersCurrentAlbumsByAlbumIdQuery,
    response: { 200: ApiModel.postApiUsersCurrentAlbumsByAlbumIdResponse200 },
    detail: { tags: ['UserApi'], operationId: 'postApiUsersCurrentAlbumsByAlbumId' },
  })
  .get('/api/users/current/followedArtists/:artistId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiUsersCurrentFollowedArtistsByArtistIdParams,
    response: { 200: 'ArtistForUserForApiContract' },
    detail: { tags: ['UserApi'], operationId: 'getApiUsersCurrentFollowedArtistsByArtistId' },
  })
  .post('/api/users/current/followedTags/:tagId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiUsersCurrentFollowedTagsByTagIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['UserApi'], operationId: 'postApiUsersCurrentFollowedTagsByTagId' },
  })
  .delete('/api/users/current/followedTags/:tagId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiUsersCurrentFollowedTagsByTagIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['UserApi'], operationId: 'deleteApiUsersCurrentFollowedTagsByTagId' },
  })
  .get('/api/users/current/ratedSongs/:songId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiUsersCurrentRatedSongsBySongIdParams,
    response: { 200: 'SongVoteRating' },
    detail: { tags: ['UserApi'], operationId: 'getApiUsersCurrentRatedSongsBySongId' },
  })
  .post('/api/users/current/refreshEntryEdit', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiUsersCurrentRefreshEntryEditQuery,
    response: { 200: 'EntryEditDataContract' },
    detail: { tags: ['UserApi'], operationId: 'postApiUsersCurrentRefreshEntryEdit' },
  })
  .post('/api/users/current/songTags/:songId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiUsersCurrentSongTagsBySongIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['UserApi'], operationId: 'postApiUsersCurrentSongTagsBySongId' },
  })
  .get('/api/users/messages/:messageId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiUsersMessagesByMessageIdParams,
    response: { 200: 'UserMessageContract' },
    detail: { tags: ['UserApi'], operationId: 'getApiUsersMessagesByMessageId' },
  })
  .get('/api/users/names', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiUsersNamesQuery,
    response: { 200: ApiModel.getApiUsersNamesResponse200 },
    detail: { tags: ['UserApi'], operationId: 'getApiUsersNames' },
  })
  .post('/api/users/profileComments/:commentId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiUsersProfileCommentsByCommentIdParams,
    body: 'CommentForApiContract',
    response: { 200: t.Void() },
    detail: { tags: ['UserApi'], operationId: 'postApiUsersProfileCommentsByCommentId' },
  })
  .delete('/api/users/profileComments/:commentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiUsersProfileCommentsByCommentIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['UserApi'], operationId: 'deleteApiUsersProfileCommentsByCommentId' },
  })
  .get('/api/users/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiUsersByIdParams,
    query: ApiModel.getApiUsersByIdQuery,
    response: { 200: 'UserForApiContract' },
    detail: { tags: ['UserApi'], operationId: 'getApiUsersById' },
  })
  .get('/api/users/:id/album-collection-statuses/:albumId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiUsersByIdAlbumCollectionStatusesByAlbumIdParams,
    response: { 200: 'AlbumForUserForApiContract' },
    detail: { tags: ['UserApi'], operationId: 'getApiUsersByIdAlbumCollectionStatusesByAlbumId' },
  })
  .get('/api/users/:id/albums', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiUsersByIdAlbumsParams,
    query: ApiModel.getApiUsersByIdAlbumsQuery,
    response: { 200: 'AlbumForUserForApiContractPartialFindResult' },
    detail: { tags: ['UserApi'], operationId: 'getApiUsersByIdAlbums' },
  })
  .get('/api/users/:id/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiUsersByIdEventsParams,
    query: ApiModel.getApiUsersByIdEventsQuery,
    response: { 200: ApiModel.getApiUsersByIdEventsResponse200 },
    detail: { tags: ['UserApi'], operationId: 'getApiUsersByIdEvents' },
  })
  .get('/api/users/:id/followedArtists', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiUsersByIdFollowedArtistsParams,
    query: ApiModel.getApiUsersByIdFollowedArtistsQuery,
    response: { 200: 'ArtistForUserForApiContractPartialFindResult' },
    detail: { tags: ['UserApi'], operationId: 'getApiUsersByIdFollowedArtists' },
  })
  .get('/api/users/:id/followedArtists/:artistId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiUsersByIdFollowedArtistsByArtistIdParams,
    response: { 200: 'ArtistForUserForApiContract' },
    detail: { tags: ['UserApi'], operationId: 'getApiUsersByIdFollowedArtistsByArtistId' },
  })
  .get('/api/users/:id/messages', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiUsersByIdMessagesParams,
    query: ApiModel.getApiUsersByIdMessagesQuery,
    response: { 200: 'UserMessageContractPartialFindResult' },
    detail: { tags: ['UserApi'], operationId: 'getApiUsersByIdMessages' },
  })
  .post('/api/users/:id/messages', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiUsersByIdMessagesParams,
    body: 'UserMessageContract',
    response: { 200: 'UserMessageContract' },
    detail: { tags: ['UserApi'], operationId: 'postApiUsersByIdMessages' },
  })
  .delete('/api/users/:id/messages', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiUsersByIdMessagesParams,
    query: ApiModel.deleteApiUsersByIdMessagesQuery,
    response: { 200: t.Void() },
    detail: { tags: ['UserApi'], operationId: 'deleteApiUsersByIdMessages' },
  })
  .get('/api/users/:id/profileComments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiUsersByIdProfileCommentsParams,
    query: ApiModel.getApiUsersByIdProfileCommentsQuery,
    response: { 200: 'CommentForApiContractPartialFindResult' },
    detail: { tags: ['UserApi'], operationId: 'getApiUsersByIdProfileComments' },
  })
  .post('/api/users/:id/profileComments', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiUsersByIdProfileCommentsParams,
    body: 'CommentForApiContract',
    response: { 200: 'CommentForApiContract' },
    detail: { tags: ['UserApi'], operationId: 'postApiUsersByIdProfileComments' },
  })
  .get('/api/users/:id/ratedSongs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiUsersByIdRatedSongsParams,
    query: ApiModel.getApiUsersByIdRatedSongsQuery,
    response: { 200: 'RatedSongForUserForApiContractPartialFindResult' },
    detail: { tags: ['UserApi'], operationId: 'getApiUsersByIdRatedSongs' },
  })
  .get('/api/users/:id/ratedSongs/:songId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiUsersByIdRatedSongsBySongIdParams,
    response: { 200: 'SongVoteRating' },
    detail: { tags: ['UserApi'], operationId: 'getApiUsersByIdRatedSongsBySongId' },
  })
  .post('/api/users/:id/reports', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiUsersByIdReportsParams,
    body: 'CreateReportModel',
    response: { 200: ApiModel.postApiUsersByIdReportsResponse200 },
    detail: { tags: ['UserApi'], operationId: 'postApiUsersByIdReports' },
  })
  .post('/api/users/:id/settings/:settingName', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiUsersByIdSettingsBySettingNameParams,
    body: ApiModel.postApiUsersByIdSettingsBySettingNameBody,
    response: { 200: t.Void() },
    detail: { tags: ['UserApi'], operationId: 'postApiUsersByIdSettingsBySettingName' },
  })
  .get('/api/users/:id/songLists', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiUsersByIdSongListsParams,
    query: ApiModel.getApiUsersByIdSongListsQuery,
    response: { 200: 'SongListForApiContractPartialFindResult' },
    detail: { tags: ['UserApi'], operationId: 'getApiUsersByIdSongLists' },
  })
  .get('/api/venues', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiVenuesQuery,
    response: { 200: 'VenueForApiContractPartialFindResult' },
    detail: { tags: ['VenueApi'], operationId: 'getApiVenues' },
  })
  .delete('/api/venues/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiVenuesByIdParams,
    query: ApiModel.deleteApiVenuesByIdQuery,
    response: { 200: t.Void() },
    detail: { tags: ['VenueApi'], operationId: 'deleteApiVenuesById' },
  })
  .post('/api/venues/:id/reports', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiVenuesByIdReportsParams,
    query: ApiModel.postApiVenuesByIdReportsQuery,
    response: { 200: t.Void() },
    detail: { tags: ['VenueApi'], operationId: 'postApiVenuesByIdReports' },
  })
