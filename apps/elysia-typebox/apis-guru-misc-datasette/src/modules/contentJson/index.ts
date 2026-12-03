import { Elysia, t } from 'elysia'
import { ContentJsonModel } from './model'

export const contentJson = new Elysia().get('/content.json', ({ query }) => { throw new Error('Not implemented') }, {
  query: ContentJsonModel.queryQuery,
  response: { 200: ContentJsonModel.queryResponse200, 400: t.Void(), 500: t.Void() },
  detail: {
    tags: [],
    summary: 'Execute a SQLite SQL query against the content database',
    description: 'Accepts SQLite SQL query, returns JSON. Does not allow PRAGMA statements.',
    operationId: 'query',
  },
})
