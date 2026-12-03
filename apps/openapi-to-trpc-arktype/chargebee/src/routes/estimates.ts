import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EstimateSchema } from '../components'

const t = initTRPC.create()

export const estimatesRouter = t.router({
  postEstimatesCreateSubscriptionForItems: t.procedure
    .output(type({ estimate: EstimateSchema.describe('Resource object representing estimate\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEstimatesPaymentSchedules: t.procedure
    .output(type({ estimate: EstimateSchema.describe('Resource object representing estimate\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEstimatesCreateInvoiceForItems: t.procedure
    .output(type({ estimate: EstimateSchema.describe('Resource object representing estimate\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEstimatesGiftSubscriptionForItems: t.procedure
    .output(type({ estimate: EstimateSchema.describe('Resource object representing estimate\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEstimatesUpdateSubscriptionForItems: t.procedure
    .output(type({ estimate: EstimateSchema.describe('Resource object representing estimate\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
