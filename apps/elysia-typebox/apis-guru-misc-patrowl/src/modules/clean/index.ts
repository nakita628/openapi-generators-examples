import { Elysia } from 'elysia'
import { ApiResponseSchema } from '../../components/schemas'
import { CleanModel } from './model'

export const clean = new Elysia()
  .model({ ApiResponse: ApiResponseSchema })
  .get('/clean', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ApiResponse' },
    detail: {
      tags: ['patrowl-engine'],
      summary: 'Clean all scans',
      description: 'Clean all current scans.',
      operationId: 'CleanScansPage',
    },
  })
  .get('/clean/:scanId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CleanModel.CleanScanPageParams,
    response: { 200: 'ApiResponse' },
    detail: {
      tags: ['patrowl-engine'],
      summary: 'Clean scan',
      description: 'Clean scan identified by id.',
      operationId: 'CleanScanPage',
    },
  })
