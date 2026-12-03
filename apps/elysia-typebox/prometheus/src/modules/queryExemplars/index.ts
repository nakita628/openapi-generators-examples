import { Elysia } from 'elysia'
import { ErrorSchema, QueryExemplarsOutputBodySchema } from '../../components/schemas'
import { QueryExemplarsModel } from './model'

export const queryExemplars = new Elysia()
  .model({ Error: ErrorSchema, QueryExemplarsOutputBody: QueryExemplarsOutputBodySchema })
  .get('/query_exemplars', ({ query }) => { throw new Error('Not implemented') }, {
    query: QueryExemplarsModel.queryExemplarsQuery,
    response: { 200: 'QueryExemplarsOutputBody', default: 'Error' },
    detail: { tags: ['query'], summary: 'Query exemplars', operationId: 'query-exemplars' },
  })
  .post('/query_exemplars', ({ body }) => { throw new Error('Not implemented') }, {
    body: QueryExemplarsModel.queryExemplarsPostBody,
    response: { 200: 'QueryExemplarsOutputBody', default: 'Error' },
    detail: { tags: ['query'], summary: 'Query exemplars', operationId: 'query-exemplars-post' },
  })
