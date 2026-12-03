import { Elysia, t } from 'elysia'
import { SearchModel } from './model'

export const search = new Elysia()
  .get('/search/v1/dataset', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SearchModel.GetDatasetsQuery,
    headers: SearchModel.GetDatasetsHeaders,
    response: { 200: t.Void() },
    detail: { tags: [], summary: 'Get datasets', operationId: 'Get datasets' },
  })
  .get('/search/v1/question', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SearchModel.GetQuestionsQuery,
    headers: SearchModel.GetQuestionsHeaders,
    response: { 200: t.Void() },
    detail: { tags: [], summary: 'Get questions', operationId: 'Get questions' },
  })
