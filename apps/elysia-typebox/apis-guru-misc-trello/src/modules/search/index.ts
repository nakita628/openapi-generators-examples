import { Elysia, t } from 'elysia'
import { SearchModel } from './model'

export const search = new Elysia()
  .get('/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.getSearchQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: { tags: ['search'], summary: 'getSearch()', operationId: 'getSearch' },
  })
  .get('/search/members', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.getSearchMembersQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: { tags: ['search'], summary: 'getSearchMembers()', operationId: 'getSearchMembers' },
  })
