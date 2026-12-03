import { Elysia, t } from 'elysia'
import { AiModel } from './model'

export const ai = new Elysia().get('/ai/news', ({ query }) => { throw new Error('Not implemented') }, {
  query: AiModel.getNewsQuery,
  response: { 200: t.Void() },
  detail: {
    tags: [],
    summary: 'Retrieves the latest news whose content contains the query string.',
    operationId: 'getNews',
  },
})
