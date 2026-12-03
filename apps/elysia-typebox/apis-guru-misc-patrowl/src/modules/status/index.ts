import { Elysia } from 'elysia'
import { ApiResponseSchema } from '../../components/schemas'
import { StatusModel } from './model'

export const status = new Elysia()
  .model({ ApiResponse: ApiResponseSchema })
  .get('/status', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ApiResponse' },
    detail: {
      tags: ['patrowl-engine'],
      summary: 'Status on all scans',
      description: 'Status all current scans.',
      operationId: 'StatusScansPage',
    },
  })
  .get('/status/:scanId', ({ params }) => { throw new Error('Not implemented') }, {
    params: StatusModel.StatusScanPageParams,
    response: { 200: 'ApiResponse' },
    detail: {
      tags: ['patrowl-engine'],
      summary: 'Status of a scan',
      description: 'Status of a scan identified by id.',
      operationId: 'StatusScanPage',
    },
  })
