import { Elysia, t } from 'elysia'
import { QueryModel } from './model'

export const query = new Elysia().get('/query', ({ query }) => { throw new Error('Not implemented') }, {
  query: QueryModel.getQueryQuery,
  response: { 200: t.Void() },
  detail: { tags: ['Query'], summary: 'Search results', operationId: 'getQuery' },
})
