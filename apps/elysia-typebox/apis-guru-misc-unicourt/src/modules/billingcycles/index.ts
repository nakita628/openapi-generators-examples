import { Elysia } from 'elysia'
import { BillingCyclesResponseSchema, ExceptionSchema } from '../../components/schemas'
import { BillingcyclesModel } from './model'

export const billingcycles = new Elysia()
  .model({ BillingCyclesResponse: BillingCyclesResponseSchema, Exception: ExceptionSchema })
  .get('/billingCycles', () => { throw new Error('Not implemented') }, {
    response: { 200: 'BillingCyclesResponse', 500: 'Exception' },
    detail: {
      tags: ['Usage API'],
      summary: 'Get all the previous 12 billing cycles.',
      description: 'An endpoint to obtain information on the previous 12 billing cycles.',
      operationId: 'getBillingCycles',
      security: [{ bearerAuth: [] }],
    },
  })
