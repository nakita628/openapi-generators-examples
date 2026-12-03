import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  MetaSchema,
  TransactionPricingPreviewRequestSchema,
  TransactionPricingPreviewResponseSchema,
} from '../components'

const t = initTRPC.create()

export const pricingPreviewRouter = t.router({
  postPricingPreview: t.procedure
    .input(TransactionPricingPreviewRequestSchema)
    .output(type({ data: TransactionPricingPreviewResponseSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
