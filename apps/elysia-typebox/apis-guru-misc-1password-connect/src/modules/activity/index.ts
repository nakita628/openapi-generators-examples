import { Elysia } from 'elysia'
import { APIRequestSchema, ErrorResponseSchema } from '../../components/schemas'
import { ActivityModel } from './model'

export const activity = new Elysia()
  .model({ APIRequest: APIRequestSchema, ErrorResponse: ErrorResponseSchema })
  .get('/activity', ({ query }) => { throw new Error('Not implemented') }, {
    query: ActivityModel.GetApiActivityQuery,
    response: { 200: ActivityModel.GetApiActivityResponse200, 401: 'ErrorResponse' },
    detail: {
      tags: ['Activity'],
      summary: 'Retrieve a list of API Requests that have been made.',
      operationId: 'GetApiActivity',
      security: [{ ConnectToken: [] }],
    },
  })
