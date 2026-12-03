import { Elysia, t } from 'elysia'
import { SuggestModel } from './model'

export const suggest = new Elysia().get('/suggest/v1/:type', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
  params: SuggestModel.GetSuggestionsParams,
  query: SuggestModel.GetSuggestionsQuery,
  headers: SuggestModel.GetSuggestionsHeaders,
  response: { 200: t.Void() },
  detail: { tags: [], summary: 'Get suggestions', operationId: 'Get suggestions' },
})
