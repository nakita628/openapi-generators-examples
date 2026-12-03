import { Elysia } from 'elysia'
import { ApiResponseSchema } from '../../components/schemas'
import { RootModel } from './model'

export const root = new Elysia()
  .model({ ApiResponse: ApiResponseSchema })
  .get('/', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ApiResponse' },
    detail: {
      tags: ['patrowl-engine'],
      summary: 'Index page',
      description: 'Return index page',
      operationId: 'getDefaultPage',
    },
  })
