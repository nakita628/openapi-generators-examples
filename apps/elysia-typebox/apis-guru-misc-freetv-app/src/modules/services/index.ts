import { Elysia } from 'elysia'
import { ApiResponseSchema, NewsItemSchema } from '../../components/schemas'
import { ServicesModel } from './model'

export const services = new Elysia()
  .model({ ApiResponse: ApiResponseSchema, NewsItem: NewsItemSchema })
  .get('/services', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.getLatestNewsQuery,
    response: { 200: 'ApiResponse' },
    detail: {
      tags: [],
      summary: 'Query the latest news',
      description: 'Get the current latest news to user',
      operationId: 'getLatestNews',
    },
  })
