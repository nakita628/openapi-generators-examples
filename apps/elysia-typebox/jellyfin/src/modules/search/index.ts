import { Elysia, t } from 'elysia'
import {
  BaseItemKindSchema,
  MediaTypeSchema,
  SearchHintSchema,
  SearchHintResultSchema,
} from '../../components/schemas'
import { SearchModel } from './model'

export const search = new Elysia()
  .model({
    BaseItemKind: BaseItemKindSchema,
    MediaType: MediaTypeSchema,
    SearchHint: SearchHintSchema,
    SearchHintResult: SearchHintResultSchema,
  })
  .get('/Search/Hints', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.GetSearchHintsQuery,
    response: { 200: 'SearchHintResult', 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Search'],
      summary: 'Gets the search hint result.',
      operationId: 'GetSearchHints',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
