import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MerchantStatusResponseSchema } from '../components'

const t = initTRPC.create()

export const merchantRouter = t.router({
  getMerchantMerchantIdStatus: t.procedure
    .input(type({ merchant_id: type('string').and(/^\d+$/) }))
    .output(MerchantStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
