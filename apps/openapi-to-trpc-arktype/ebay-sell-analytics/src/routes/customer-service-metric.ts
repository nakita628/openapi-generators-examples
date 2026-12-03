import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetCustomerServiceMetricResponseSchema } from '../components'

const t = initTRPC.create()

export const customerServiceMetricRouter = t.router({
  getCustomerServiceMetricCustomerServiceMetricTypeEvaluationType: t.procedure
    .input(
      type({
        customer_service_metric_type: 'string',
        evaluation_marketplace_id: 'string',
        evaluation_type: 'string',
      }),
    )
    .output(GetCustomerServiceMetricResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
