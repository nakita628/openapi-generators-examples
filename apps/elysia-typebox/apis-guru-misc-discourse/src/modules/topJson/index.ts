import { Elysia } from 'elysia'
import { TopJsonModel } from './model'

export const topJson = new Elysia().get('/top.json', ({ query, headers }) => { throw new Error('Not implemented') }, {
  query: TopJsonModel.listTopTopicsQuery,
  headers: TopJsonModel.listTopTopicsHeaders,
  response: { 200: TopJsonModel.listTopTopicsResponse200 },
  detail: {
    tags: ['Topics'],
    summary: 'Get the top topics filtered by period',
    operationId: 'listTopTopics',
  },
})
