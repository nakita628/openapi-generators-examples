import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SellerEligibilityMultiProgramResponseSchema } from '../components'

const t = initTRPC.create()

export const advertisingEligibilityRouter = t.router({
  getAdvertisingEligibility: t.procedure
    .input(type({ 'program_types?': 'string' }))
    .output(SellerEligibilityMultiProgramResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
