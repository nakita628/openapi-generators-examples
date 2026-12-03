import { Elysia } from 'elysia'
import { DbModel } from './model'

export const db = new Elysia().get('/db', ({ query }) => { throw new Error('Not implemented') }, {
  query: DbModel.queryDbQuery,
  response: { 200: DbModel.queryDbResponse200 },
  detail: { tags: [], description: 'Query domain database', operationId: 'queryDb' },
})
