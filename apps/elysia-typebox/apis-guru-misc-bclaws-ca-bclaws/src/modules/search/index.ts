import { Elysia, t } from 'elysia'
import { SearchModel } from './model'

export const search = new Elysia().get('/search/:aspectId/fullsearch', ({ params, query }) => { throw new Error('Not implemented') }, {
  params: SearchModel.getSearchByAspectIdFullsearchParams,
  query: SearchModel.getSearchByAspectIdFullsearchQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['search'],
    summary:
      'A listing of metadata available for the specified aspect and search term from the BCLaws legislative repository',
    operationId: 'getSearchByAspectIdFullsearch',
  },
})
