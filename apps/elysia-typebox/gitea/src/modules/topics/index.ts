import { Elysia } from 'elysia'
import {
  APIErrorSchema,
  TopicListResponseSchema,
  TopicResponseSchema,
} from '../../components/schemas'
import { TopicsModel } from './model'

export const topics = new Elysia()
  .model({
    APIError: APIErrorSchema,
    TopicListResponse: TopicListResponseSchema,
    TopicResponse: TopicResponseSchema,
  })
  .get('/topics/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: TopicsModel.topicSearchQuery,
    response: { 200: 'TopicListResponse', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'search topics via keyword',
      operationId: 'topicSearch',
    },
  })
