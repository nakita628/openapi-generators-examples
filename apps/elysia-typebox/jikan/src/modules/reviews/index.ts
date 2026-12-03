import { Elysia, t } from 'elysia'
import { ReviewsModel } from './model'

export const reviews = new Elysia()
  .get('/reviews/anime', ({ query }) => { throw new Error('Not implemented') }, {
    query: ReviewsModel.getRecentAnimeReviewsQuery,
    response: { 200: ReviewsModel.getRecentAnimeReviewsResponse200, 400: t.Void() },
    detail: { tags: ['reviews'], operationId: 'getRecentAnimeReviews' },
  })
  .get('/reviews/manga', ({ query }) => { throw new Error('Not implemented') }, {
    query: ReviewsModel.getRecentMangaReviewsQuery,
    response: { 200: ReviewsModel.getRecentMangaReviewsResponse200, 400: t.Void() },
    detail: { tags: ['reviews'], operationId: 'getRecentMangaReviews' },
  })
