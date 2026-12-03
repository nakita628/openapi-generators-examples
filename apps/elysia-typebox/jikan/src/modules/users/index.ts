import { Elysia, t } from 'elysia'
import {
  AnimeImagesSchema,
  AnimeMetaSchema,
  AnimeReviewSchema,
  CharacterImagesSchema,
  CharacterMetaSchema,
  ExternalLinksSchema,
  HistorySchema,
  MalUrlSchema,
  MalUrl2Schema,
  MangaImagesSchema,
  MangaMetaSchema,
  MangaReviewSchema,
  PaginationSchema,
  RecommendationsSchema,
  UserAboutSchema,
  UserByIdSchema,
  UserClubsSchema,
  UserFavoritesSchema,
  UserFriendsSchema,
  UserHistorySchema,
  UserImagesSchema,
  UserMetaSchema,
  UserProfileSchema,
  UserProfileFullSchema,
  UserStatisticsSchema,
  UserUpdatesSchema,
  UsersSearchSchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    AnimeImages: AnimeImagesSchema,
    AnimeMeta: AnimeMetaSchema,
    AnimeReview: AnimeReviewSchema,
    CharacterImages: CharacterImagesSchema,
    CharacterMeta: CharacterMetaSchema,
    ExternalLinks: ExternalLinksSchema,
    History: HistorySchema,
    MalUrl: MalUrlSchema,
    MalUrl2: MalUrl2Schema,
    MangaImages: MangaImagesSchema,
    MangaMeta: MangaMetaSchema,
    MangaReview: MangaReviewSchema,
    Pagination: PaginationSchema,
    Recommendations: RecommendationsSchema,
    UserAbout: UserAboutSchema,
    UserById: UserByIdSchema,
    UserClubs: UserClubsSchema,
    UserFavorites: UserFavoritesSchema,
    UserFriends: UserFriendsSchema,
    UserHistory: UserHistorySchema,
    UserImages: UserImagesSchema,
    UserMeta: UserMetaSchema,
    UserProfile: UserProfileSchema,
    UserProfileFull: UserProfileFullSchema,
    UserStatistics: UserStatisticsSchema,
    UserUpdates: UserUpdatesSchema,
    UsersSearch: UsersSearchSchema,
  })
  .get('/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.getUsersSearchQuery,
    response: { 200: 'UsersSearch', 400: t.Void() },
    detail: { tags: ['users'], operationId: 'getUsersSearch' },
  })
  .get('/users/userbyid/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUserByIdParams,
    response: { 200: UsersModel.getUserByIdResponse200, 400: t.Void() },
    detail: { tags: ['users'], operationId: 'getUserById' },
  })
  .get('/users/:username/full', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUserFullProfileParams,
    response: { 200: UsersModel.getUserFullProfileResponse200, 400: t.Void() },
    detail: { tags: ['users'], operationId: 'getUserFullProfile' },
  })
  .get('/users/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUserProfileParams,
    response: { 200: UsersModel.getUserProfileResponse200, 400: t.Void() },
    detail: { tags: ['users'], operationId: 'getUserProfile' },
  })
  .get('/users/:username/statistics', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUserStatisticsParams,
    response: { 200: 'UserStatistics', 400: t.Void() },
    detail: { tags: ['users'], operationId: 'getUserStatistics' },
  })
  .get('/users/:username/favorites', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUserFavoritesParams,
    response: { 200: UsersModel.getUserFavoritesResponse200, 400: t.Void() },
    detail: { tags: ['users'], operationId: 'getUserFavorites' },
  })
  .get('/users/:username/userupdates', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUserUpdatesParams,
    response: { 200: 'UserUpdates', 400: t.Void() },
    detail: { tags: ['users'], operationId: 'getUserUpdates' },
  })
  .get('/users/:username/about', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUserAboutParams,
    response: { 200: 'UserAbout', 400: t.Void() },
    detail: { tags: ['users'], operationId: 'getUserAbout' },
  })
  .get('/users/:username/history', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUserHistoryParams,
    query: UsersModel.getUserHistoryQuery,
    response: { 200: 'UserHistory', 400: t.Void() },
    detail: { tags: ['users'], operationId: 'getUserHistory' },
  })
  .get('/users/:username/friends', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUserFriendsParams,
    query: UsersModel.getUserFriendsQuery,
    response: { 200: 'UserFriends', 400: t.Void() },
    detail: { tags: ['users'], operationId: 'getUserFriends' },
  })
  .get('/users/:username/animelist', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUserAnimelistParams,
    query: UsersModel.getUserAnimelistQuery,
    response: { 200: UsersModel.getUserAnimelistResponse200, 400: t.Void() },
    detail: {
      tags: ['users'],
      description:
        "User Anime lists have been discontinued since May 1st, 2022. <a href='https://docs.google.com/document/d/1-6H-agSnqa8Mfmw802UYfGQrceIEnAaEh4uCXAPiX5A'>Read more</a>",
      operationId: 'getUserAnimelist',
    },
  })
  .get('/users/:username/mangalist', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUserMangaListParams,
    query: UsersModel.getUserMangaListQuery,
    response: { 200: UsersModel.getUserMangaListResponse200, 400: t.Void() },
    detail: {
      tags: ['users'],
      description:
        "User Manga lists have been discontinued since May 1st, 2022. <a href='https://docs.google.com/document/d/1-6H-agSnqa8Mfmw802UYfGQrceIEnAaEh4uCXAPiX5A'>Read more</a>",
      operationId: 'getUserMangaList',
    },
  })
  .get('/users/:username/reviews', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUserReviewsParams,
    query: UsersModel.getUserReviewsQuery,
    response: { 200: UsersModel.getUserReviewsResponse200, 400: t.Void() },
    detail: { tags: ['users'], operationId: 'getUserReviews' },
  })
  .get('/users/:username/recommendations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUserRecommendationsParams,
    query: UsersModel.getUserRecommendationsQuery,
    response: { 200: 'Recommendations', 400: t.Void() },
    detail: { tags: ['users'], operationId: 'getUserRecommendations' },
  })
  .get('/users/:username/clubs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUserClubsParams,
    query: UsersModel.getUserClubsQuery,
    response: { 200: 'UserClubs', 400: t.Void() },
    detail: { tags: ['users'], operationId: 'getUserClubs' },
  })
  .get('/users/:username/external', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUserExternalParams,
    response: { 200: 'ExternalLinks', 400: t.Void() },
    detail: { tags: ['users'], operationId: 'getUserExternal' },
  })
