import { Elysia } from 'elysia'
import { MovieSchema } from '../../components/schemas'
import { ReviewsModel } from './model'

export const reviews = new Elysia()
  .model({ Movie: MovieSchema })
  .get('/reviews/search.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: ReviewsModel.getReviewsSearchJsonQuery,
    response: { 200: ReviewsModel.getReviewsSearchJsonResponse200 },
    detail: { tags: [], operationId: 'getReviewsSearch.json' },
  })
