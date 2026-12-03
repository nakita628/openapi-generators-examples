import { Elysia } from 'elysia'
import { ApiResponseSchema } from '../../components/schemas'
import { InfoModel } from './model'

export const info = new Elysia()
  .model({ ApiResponse: ApiResponseSchema })
  .get('/info', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ApiResponse' },
    detail: {
      tags: ['patrowl-engine'],
      summary: 'Engine info page',
      description: 'Return information on engine.',
      operationId: 'getInfoPage',
    },
  })
