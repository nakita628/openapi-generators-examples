import { Elysia, t } from 'elysia'
import { SearchHintSchema, SearchHintResultSchema } from '../../components/schemas'
import { SearchModel } from './model'

export const search = new Elysia()
  .model({ SearchHint: SearchHintSchema, SearchHintResult: SearchHintResultSchema })
  .get('/Search/Hints', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.GetQuery,
    response: { 200: 'SearchHintResult', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Search'],
      summary: 'Gets the search hint result.',
      operationId: 'Get',
      security: [{ CustomAuthentication: [] }],
    },
  })
