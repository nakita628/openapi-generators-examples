import { Elysia } from 'elysia'
import { ApiResponseSchema } from '../../components/schemas'
import { StopscansModel } from './model'

export const stopscans = new Elysia()
  .model({ ApiResponse: ApiResponseSchema })
  .get('/stopscans', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ApiResponse' },
    detail: {
      tags: ['patrowl-engine'],
      summary: 'Stop all scans',
      description: 'Stop all current scans.',
      operationId: 'StopScansPage',
    },
  })
