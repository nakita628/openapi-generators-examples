import { Elysia } from 'elysia'
import { ApiErrorResponseSchema, StatusResponseSchema } from '../../components/schemas'
import { StatusModel } from './model'

export const status = new Elysia()
  .model({ ApiErrorResponse: ApiErrorResponseSchema, StatusResponse: StatusResponseSchema })
  .get('/status', () => { throw new Error('Not implemented') }, {
    response: { 200: 'StatusResponse', 500: 'ApiErrorResponse' },
    detail: {
      tags: ['System'],
      summary: 'Service status',
      description: 'Get the API service status',
      operationId: 'get_status',
    },
  })
