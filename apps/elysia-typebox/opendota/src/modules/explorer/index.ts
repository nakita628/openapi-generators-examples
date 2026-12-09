import { Elysia, t } from 'elysia'
import { ExplorerModel } from './model'

export const explorer = new Elysia().get('/explorer', ({ query }) => { throw new Error('Not implemented') }, {
  query: ExplorerModel.get_explorerQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['explorer'],
    summary: 'GET /explorer',
    description:
      'Submit arbitrary SQL queries to the database. This call counts as 10 calls for rate limit (but not billing) purposes.',
    operationId: 'get_explorer',
  },
})
