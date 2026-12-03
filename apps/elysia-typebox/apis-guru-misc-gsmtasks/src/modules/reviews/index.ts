import { Elysia, t } from 'elysia'
import { ReviewSchema } from '../../components/schemas'
import { ReviewsModel } from './model'

export const reviews = new Elysia()
  .model({ Review: ReviewSchema })
  .get('/reviews', ({ query }) => { throw new Error('Not implemented') }, {
    query: ReviewsModel.reviews_listQuery,
    response: { 200: t.Void() },
    detail: { tags: ['reviews'], operationId: 'reviews_list', security: [{ tokenAuth: [] }] },
  })
  .post('/reviews', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ReviewsModel.reviews_createQuery,
    body: 'Review',
    response: { 201: t.Void() },
    detail: { tags: ['reviews'], operationId: 'reviews_create', security: [{ tokenAuth: [] }, {}] },
  })
  .get('/reviews/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReviewsModel.reviews_retrieveParams,
    query: ReviewsModel.reviews_retrieveQuery,
    response: { 200: t.Void() },
    detail: { tags: ['reviews'], operationId: 'reviews_retrieve', security: [{ tokenAuth: [] }] },
  })
