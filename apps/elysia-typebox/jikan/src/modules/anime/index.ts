import { Elysia, t } from 'elysia'
import {
  AnimeSchema,
  AnimeCharactersSchema,
  AnimeEpisodeSchema,
  AnimeEpisodesSchema,
  AnimeFullSchema,
  AnimeImagesSchema,
  AnimeMetaSchema,
  AnimeNewsSchema,
  AnimeReviewSchema,
  AnimeReviewsSchema,
  AnimeSearchSchema,
  AnimeStaffSchema,
  AnimeStatisticsSchema,
  AnimeThemesSchema,
  AnimeTypesSchema,
  AnimeUserupdatesSchema,
  AnimeVideosSchema,
  AnimeVideosEpisodesSchema,
  BroadcastSchema,
  CharacterImagesSchema,
  CommonImagesSchema,
  DaterangeSchema,
  EntryRecommendationsSchema,
  ExternalLinksSchema,
  ForumSchema,
  MalUrlSchema,
  MangaImagesSchema,
  MangaMetaSchema,
  MoreinfoSchema,
  NewsSchema,
  PaginationSchema,
  PaginationPlusSchema,
  PeopleImagesSchema,
  PicturesVariantsSchema,
  RelationSchema,
  TitleSchema,
  TrailerSchema,
  TrailerBaseSchema,
  TrailerImagesSchema,
  UserImagesSchema,
  UserMetaSchema,
} from '../../components/schemas'
import { AnimeModel } from './model'

export const anime = new Elysia()
  .model({
    Anime: AnimeSchema,
    AnimeCharacters: AnimeCharactersSchema,
    AnimeEpisode: AnimeEpisodeSchema,
    AnimeEpisodes: AnimeEpisodesSchema,
    AnimeFull: AnimeFullSchema,
    AnimeImages: AnimeImagesSchema,
    AnimeMeta: AnimeMetaSchema,
    AnimeNews: AnimeNewsSchema,
    AnimeReview: AnimeReviewSchema,
    AnimeReviews: AnimeReviewsSchema,
    AnimeSearch: AnimeSearchSchema,
    AnimeStaff: AnimeStaffSchema,
    AnimeStatistics: AnimeStatisticsSchema,
    AnimeThemes: AnimeThemesSchema,
    AnimeTypes: AnimeTypesSchema,
    AnimeUserupdates: AnimeUserupdatesSchema,
    AnimeVideos: AnimeVideosSchema,
    AnimeVideosEpisodes: AnimeVideosEpisodesSchema,
    Broadcast: BroadcastSchema,
    CharacterImages: CharacterImagesSchema,
    CommonImages: CommonImagesSchema,
    Daterange: DaterangeSchema,
    EntryRecommendations: EntryRecommendationsSchema,
    ExternalLinks: ExternalLinksSchema,
    Forum: ForumSchema,
    MalUrl: MalUrlSchema,
    MangaImages: MangaImagesSchema,
    MangaMeta: MangaMetaSchema,
    Moreinfo: MoreinfoSchema,
    News: NewsSchema,
    Pagination: PaginationSchema,
    PaginationPlus: PaginationPlusSchema,
    PeopleImages: PeopleImagesSchema,
    PicturesVariants: PicturesVariantsSchema,
    Relation: RelationSchema,
    Title: TitleSchema,
    Trailer: TrailerSchema,
    TrailerBase: TrailerBaseSchema,
    TrailerImages: TrailerImagesSchema,
    UserImages: UserImagesSchema,
    UserMeta: UserMetaSchema,
  })
  .get('/anime/:id/full', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnimeModel.getAnimeFullByIdParams,
    response: { 200: AnimeModel.getAnimeFullByIdResponse200, 400: t.Void() },
    detail: { tags: ['anime'], operationId: 'getAnimeFullById' },
  })
  .get('/anime/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnimeModel.getAnimeByIdParams,
    response: { 200: AnimeModel.getAnimeByIdResponse200, 400: t.Void() },
    detail: { tags: ['anime'], operationId: 'getAnimeById' },
  })
  .get('/anime/:id/characters', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnimeModel.getAnimeCharactersParams,
    response: { 200: 'AnimeCharacters', 400: t.Void() },
    detail: { tags: ['anime'], operationId: 'getAnimeCharacters' },
  })
  .get('/anime/:id/staff', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnimeModel.getAnimeStaffParams,
    response: { 200: 'AnimeStaff', 400: t.Void() },
    detail: { tags: ['anime'], operationId: 'getAnimeStaff' },
  })
  .get('/anime/:id/episodes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AnimeModel.getAnimeEpisodesParams,
    query: AnimeModel.getAnimeEpisodesQuery,
    response: { 200: 'AnimeEpisodes', 400: t.Void() },
    detail: { tags: ['anime'], operationId: 'getAnimeEpisodes' },
  })
  .get('/anime/:id/episodes/:episode', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnimeModel.getAnimeEpisodeByIdParams,
    response: { 200: AnimeModel.getAnimeEpisodeByIdResponse200, 400: t.Void() },
    detail: { tags: ['anime'], operationId: 'getAnimeEpisodeById' },
  })
  .get('/anime/:id/news', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AnimeModel.getAnimeNewsParams,
    query: AnimeModel.getAnimeNewsQuery,
    response: { 200: 'AnimeNews', 400: t.Void() },
    detail: { tags: ['anime'], operationId: 'getAnimeNews' },
  })
  .get('/anime/:id/forum', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AnimeModel.getAnimeForumParams,
    query: AnimeModel.getAnimeForumQuery,
    response: { 200: 'Forum', 400: t.Void() },
    detail: { tags: ['anime'], operationId: 'getAnimeForum' },
  })
  .get('/anime/:id/videos', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnimeModel.getAnimeVideosParams,
    response: { 200: 'AnimeVideos', 400: t.Void() },
    detail: { tags: ['anime'], operationId: 'getAnimeVideos' },
  })
  .get('/anime/:id/videos/episodes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AnimeModel.getAnimeVideosEpisodesParams,
    query: AnimeModel.getAnimeVideosEpisodesQuery,
    response: { 200: 'AnimeVideosEpisodes', 400: t.Void() },
    detail: { tags: ['anime'], operationId: 'getAnimeVideosEpisodes' },
  })
  .get('/anime/:id/pictures', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnimeModel.getAnimePicturesParams,
    response: { 200: 'PicturesVariants', 400: t.Void() },
    detail: { tags: ['anime'], operationId: 'getAnimePictures' },
  })
  .get('/anime/:id/statistics', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnimeModel.getAnimeStatisticsParams,
    response: { 200: 'AnimeStatistics', 400: t.Void() },
    detail: { tags: ['anime'], operationId: 'getAnimeStatistics' },
  })
  .get('/anime/:id/moreinfo', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnimeModel.getAnimeMoreInfoParams,
    response: { 200: 'Moreinfo', 400: t.Void() },
    detail: { tags: ['anime'], operationId: 'getAnimeMoreInfo' },
  })
  .get('/anime/:id/recommendations', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnimeModel.getAnimeRecommendationsParams,
    response: { 200: 'EntryRecommendations', 400: t.Void() },
    detail: { tags: ['anime'], operationId: 'getAnimeRecommendations' },
  })
  .get('/anime/:id/userupdates', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AnimeModel.getAnimeUserUpdatesParams,
    query: AnimeModel.getAnimeUserUpdatesQuery,
    response: { 200: 'AnimeUserupdates', 400: t.Void() },
    detail: { tags: ['anime'], operationId: 'getAnimeUserUpdates' },
  })
  .get('/anime/:id/reviews', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AnimeModel.getAnimeReviewsParams,
    query: AnimeModel.getAnimeReviewsQuery,
    response: { 200: 'AnimeReviews', 400: t.Void() },
    detail: { tags: ['anime'], operationId: 'getAnimeReviews' },
  })
  .get('/anime/:id/relations', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnimeModel.getAnimeRelationsParams,
    response: { 200: AnimeModel.getAnimeRelationsResponse200 },
    detail: { tags: ['anime'], operationId: 'getAnimeRelations' },
  })
  .get('/anime/:id/themes', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnimeModel.getAnimeThemesParams,
    response: { 200: 'AnimeThemes', 400: t.Void() },
    detail: { tags: ['anime'], operationId: 'getAnimeThemes' },
  })
  .get('/anime/:id/external', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnimeModel.getAnimeExternalParams,
    response: { 200: 'ExternalLinks', 400: t.Void() },
    detail: { tags: ['anime'], operationId: 'getAnimeExternal' },
  })
  .get('/anime/:id/streaming', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnimeModel.getAnimeStreamingParams,
    response: { 200: 'ExternalLinks', 400: t.Void() },
    detail: { tags: ['anime'], operationId: 'getAnimeStreaming' },
  })
  .get('/anime', ({ query }) => { throw new Error('Not implemented') }, {
    query: AnimeModel.getAnimeSearchQuery,
    response: { 200: 'AnimeSearch', 400: t.Void() },
    detail: { tags: ['anime'], operationId: 'getAnimeSearch' },
  })
