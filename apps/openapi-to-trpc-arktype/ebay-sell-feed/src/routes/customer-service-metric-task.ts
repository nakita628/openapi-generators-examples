import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateServiceMetricsTaskRequestSchema,
  CustomerServiceMetricTaskCollectionSchema,
  ServiceMetricsTaskSchema,
} from '../components'

const t = initTRPC.create()

export const customerServiceMetricTaskRouter = t.router({
  getCustomerServiceMetricTask: t.procedure
    .input(
      type({
        'date_range?': 'string',
        'feed_type?': 'string',
        'limit?': 'string',
        'look_back_days?': 'string',
        'offset?': 'string',
      }),
    )
    .output(CustomerServiceMetricTaskCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomerServiceMetricTask: t.procedure
    .input(
      CreateServiceMetricsTaskRequestSchema.describe(
        'Request payload containing version, feedType, and optional filterCriteria.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomerServiceMetricTaskTaskId: t.procedure
    .input(type({ task_id: 'string' }))
    .output(ServiceMetricsTaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
