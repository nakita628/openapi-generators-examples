import { Elysia } from 'elysia'
import { DailyUsageResponseSchema, ExceptionSchema } from '../../components/schemas'
import { DailyusageModel } from './model'

export const dailyusage = new Elysia()
  .model({ DailyUsageResponse: DailyUsageResponseSchema, Exception: ExceptionSchema })
  .get('/dailyUsage/:date', ({ params }) => { throw new Error('Not implemented') }, {
    params: DailyusageModel.getDailyUsageByDateParams,
    response: { 200: 'DailyUsageResponse', 404: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Usage API'],
      summary: 'Get API usage for a requested Date.',
      description: 'An endpoint to obtain information on API usage for a specific day.',
      operationId: 'getDailyUsageByDate',
      security: [{ bearerAuth: [] }],
    },
  })
