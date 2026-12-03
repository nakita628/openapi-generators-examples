import { Elysia } from 'elysia'
import { ApiResponseSchema } from '../../components/schemas'
import { StopModel } from './model'

export const stop = new Elysia()
  .model({ ApiResponse: ApiResponseSchema })
  .get('/stop/:scanId', ({ params }) => { throw new Error('Not implemented') }, {
    params: StopModel.StopScanPageParams,
    response: { 200: 'ApiResponse' },
    detail: {
      tags: ['patrowl-engine'],
      summary: 'Stop a scan',
      description: 'Stop a scan identified by id.',
      operationId: 'StopScanPage',
    },
  })
