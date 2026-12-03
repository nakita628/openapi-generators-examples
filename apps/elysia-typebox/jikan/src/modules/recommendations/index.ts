import { Elysia, t } from 'elysia'
import {
  AnimeImagesSchema,
  AnimeMetaSchema,
  MangaImagesSchema,
  MangaMetaSchema,
  PaginationSchema,
  RecommendationsSchema,
  UserByIdSchema,
} from '../../components/schemas'
import { RecommendationsModel } from './model'

export const recommendations = new Elysia()
  .model({
    AnimeImages: AnimeImagesSchema,
    AnimeMeta: AnimeMetaSchema,
    MangaImages: MangaImagesSchema,
    MangaMeta: MangaMetaSchema,
    Pagination: PaginationSchema,
    Recommendations: RecommendationsSchema,
    UserById: UserByIdSchema,
  })
  .get('/recommendations/anime', ({ query }) => { throw new Error('Not implemented') }, {
    query: RecommendationsModel.getRecentAnimeRecommendationsQuery,
    response: { 200: 'Recommendations', 400: t.Void() },
    detail: { tags: ['recommendations'], operationId: 'getRecentAnimeRecommendations' },
  })
  .get('/recommendations/manga', ({ query }) => { throw new Error('Not implemented') }, {
    query: RecommendationsModel.getRecentMangaRecommendationsQuery,
    response: { 200: 'Recommendations', 400: t.Void() },
    detail: { tags: ['recommendations'], operationId: 'getRecentMangaRecommendations' },
  })
