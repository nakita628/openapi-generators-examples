import { Elysia } from 'elysia'
import { LatestJsonModel } from './model'

export const latestJson = new Elysia().get('/latest.json', ({ query, headers }) => { throw new Error('Not implemented') }, {
  query: LatestJsonModel.listLatestTopicsQuery,
  headers: LatestJsonModel.listLatestTopicsHeaders,
  response: { 200: LatestJsonModel.listLatestTopicsResponse200 },
  detail: { tags: ['Topics'], summary: 'Get the latest topics', operationId: 'listLatestTopics' },
})
