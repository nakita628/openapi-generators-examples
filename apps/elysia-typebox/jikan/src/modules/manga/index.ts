import { Elysia, t } from 'elysia'
import {
  AnimeImagesSchema,
  AnimeMetaSchema,
  CharacterImagesSchema,
  CharacterMetaSchema,
  CommonImagesSchema,
  DaterangeSchema,
  EntryRecommendationsSchema,
  ExternalLinksSchema,
  ForumSchema,
  MalUrlSchema,
  MangaSchema,
  MangaCharactersSchema,
  MangaFullSchema,
  MangaImagesSchema,
  MangaMetaSchema,
  MangaNewsSchema,
  MangaPicturesSchema,
  MangaReviewSchema,
  MangaReviewsSchema,
  MangaSearchSchema,
  MangaStatisticsSchema,
  MangaUserupdatesSchema,
  MoreinfoSchema,
  NewsSchema,
  PaginationSchema,
  PaginationPlusSchema,
  RelationSchema,
  TitleSchema,
  UserImagesSchema,
  UserMetaSchema,
} from '../../components/schemas'
import { MangaModel } from './model'

export const manga = new Elysia()
  .model({
    AnimeImages: AnimeImagesSchema,
    AnimeMeta: AnimeMetaSchema,
    CharacterImages: CharacterImagesSchema,
    CharacterMeta: CharacterMetaSchema,
    CommonImages: CommonImagesSchema,
    Daterange: DaterangeSchema,
    EntryRecommendations: EntryRecommendationsSchema,
    ExternalLinks: ExternalLinksSchema,
    Forum: ForumSchema,
    MalUrl: MalUrlSchema,
    Manga: MangaSchema,
    MangaCharacters: MangaCharactersSchema,
    MangaFull: MangaFullSchema,
    MangaImages: MangaImagesSchema,
    MangaMeta: MangaMetaSchema,
    MangaNews: MangaNewsSchema,
    MangaPictures: MangaPicturesSchema,
    MangaReview: MangaReviewSchema,
    MangaReviews: MangaReviewsSchema,
    MangaSearch: MangaSearchSchema,
    MangaStatistics: MangaStatisticsSchema,
    MangaUserupdates: MangaUserupdatesSchema,
    Moreinfo: MoreinfoSchema,
    News: NewsSchema,
    Pagination: PaginationSchema,
    PaginationPlus: PaginationPlusSchema,
    Relation: RelationSchema,
    Title: TitleSchema,
    UserImages: UserImagesSchema,
    UserMeta: UserMetaSchema,
  })
  .get('/manga/:id/full', ({ params }) => { throw new Error('Not implemented') }, {
    params: MangaModel.getMangaFullByIdParams,
    response: { 200: MangaModel.getMangaFullByIdResponse200, 400: t.Void() },
    detail: { tags: ['manga'], operationId: 'getMangaFullById' },
  })
  .get('/manga/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MangaModel.getMangaByIdParams,
    response: { 200: MangaModel.getMangaByIdResponse200, 400: t.Void() },
    detail: { tags: ['manga'], operationId: 'getMangaById' },
  })
  .get('/manga/:id/characters', ({ params }) => { throw new Error('Not implemented') }, {
    params: MangaModel.getMangaCharactersParams,
    response: { 200: 'MangaCharacters', 400: t.Void() },
    detail: { tags: ['manga'], operationId: 'getMangaCharacters' },
  })
  .get('/manga/:id/news', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MangaModel.getMangaNewsParams,
    query: MangaModel.getMangaNewsQuery,
    response: { 200: 'MangaNews', 400: t.Void() },
    detail: { tags: ['manga'], operationId: 'getMangaNews' },
  })
  .get('/manga/:id/forum', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MangaModel.getMangaTopicsParams,
    query: MangaModel.getMangaTopicsQuery,
    response: { 200: 'Forum', 400: t.Void() },
    detail: { tags: ['manga'], operationId: 'getMangaTopics' },
  })
  .get('/manga/:id/pictures', ({ params }) => { throw new Error('Not implemented') }, {
    params: MangaModel.getMangaPicturesParams,
    response: { 200: 'MangaPictures', 400: t.Void() },
    detail: { tags: ['manga'], operationId: 'getMangaPictures' },
  })
  .get('/manga/:id/statistics', ({ params }) => { throw new Error('Not implemented') }, {
    params: MangaModel.getMangaStatisticsParams,
    response: { 200: 'MangaStatistics', 400: t.Void() },
    detail: { tags: ['manga'], operationId: 'getMangaStatistics' },
  })
  .get('/manga/:id/moreinfo', ({ params }) => { throw new Error('Not implemented') }, {
    params: MangaModel.getMangaMoreInfoParams,
    response: { 200: 'Moreinfo', 400: t.Void() },
    detail: { tags: ['manga'], operationId: 'getMangaMoreInfo' },
  })
  .get('/manga/:id/recommendations', ({ params }) => { throw new Error('Not implemented') }, {
    params: MangaModel.getMangaRecommendationsParams,
    response: { 200: 'EntryRecommendations', 400: t.Void() },
    detail: { tags: ['manga'], operationId: 'getMangaRecommendations' },
  })
  .get('/manga/:id/userupdates', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MangaModel.getMangaUserUpdatesParams,
    query: MangaModel.getMangaUserUpdatesQuery,
    response: { 200: 'MangaUserupdates', 400: t.Void() },
    detail: { tags: ['manga'], operationId: 'getMangaUserUpdates' },
  })
  .get('/manga/:id/reviews', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MangaModel.getMangaReviewsParams,
    query: MangaModel.getMangaReviewsQuery,
    response: { 200: 'MangaReviews', 400: t.Void() },
    detail: { tags: ['manga'], operationId: 'getMangaReviews' },
  })
  .get('/manga/:id/relations', ({ params }) => { throw new Error('Not implemented') }, {
    params: MangaModel.getMangaRelationsParams,
    response: { 200: MangaModel.getMangaRelationsResponse200, 400: t.Void() },
    detail: { tags: ['manga'], operationId: 'getMangaRelations' },
  })
  .get('/manga/:id/external', ({ params }) => { throw new Error('Not implemented') }, {
    params: MangaModel.getMangaExternalParams,
    response: { 200: 'ExternalLinks', 400: t.Void() },
    detail: { tags: ['manga'], operationId: 'getMangaExternal' },
  })
  .get('/manga', ({ query }) => { throw new Error('Not implemented') }, {
    query: MangaModel.getMangaSearchQuery,
    response: { 200: 'MangaSearch', 400: t.Void() },
    detail: { tags: ['manga'], operationId: 'getMangaSearch' },
  })
