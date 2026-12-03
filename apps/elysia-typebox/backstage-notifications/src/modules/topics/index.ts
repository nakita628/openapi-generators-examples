import { Elysia, t } from 'elysia'
import { GetTopicsResponseSchema } from '../../components/schemas'
import { TopicsModel } from './model'

export const topics = new Elysia()
  .model({ GetTopicsResponse: GetTopicsResponseSchema })
  .get('/topics', ({ query }) => { throw new Error('Not implemented') }, {
    query: TopicsModel.GetTopicsQuery,
    response: { 200: 'GetTopicsResponse', default: t.Void() },
    detail: {
      tags: [],
      description: 'List notification topics that the user has received notifications on.',
      operationId: 'GetTopics',
      security: [{}, { JWT: [] }],
    },
  })
