import { Elysia } from 'elysia'
import { BillingCycleUsageResponseSchema, ExceptionSchema } from '../../components/schemas'
import { BillingcycleusageModel } from './model'

export const billingcycleusage = new Elysia()
  .model({ BillingCycleUsageResponse: BillingCycleUsageResponseSchema, Exception: ExceptionSchema })
  .get('/billingCycleUsage/:billingCycle', ({ params }) => { throw new Error('Not implemented') }, {
    params: BillingcycleusageModel.getBillingUsageByBillingCycleParams,
    response: { 200: 'BillingCycleUsageResponse', 404: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Usage API'],
      summary: 'Specify the billing cycle to know the API usage.',
      description: 'An endpoint to obtain information on API usage for a specific billing cycle.',
      operationId: 'getBillingUsageByBillingCycle',
      security: [{ bearerAuth: [] }],
    },
  })
