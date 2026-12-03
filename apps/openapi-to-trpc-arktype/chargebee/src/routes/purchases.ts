import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EstimateSchema, PurchaseSchema } from '../components'

const t = initTRPC.create()

export const purchasesRouter = t.router({
  postPurchases: t.procedure
    .output(type({ purchase: PurchaseSchema.describe('Resource object representing purchase\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPurchasesEstimate: t.procedure
    .output(type({ estimate: EstimateSchema.describe('Resource object representing estimate\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
