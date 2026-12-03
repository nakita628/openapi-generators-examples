import { Elysia } from 'elysia'
import { ApiResponseSchema, ScanDefinitionSchema } from '../../components/schemas'
import { StartscanModel } from './model'

export const startscan = new Elysia()
  .model({ ApiResponse: ApiResponseSchema, ScanDefinition: ScanDefinitionSchema })
  .post('/startscan', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ScanDefinition',
    response: { 200: 'ApiResponse' },
    detail: {
      tags: ['patrowl-engine'],
      summary: 'Start a new scan',
      description: 'Start a new scan.',
      operationId: 'StartScanPage',
    },
  })
