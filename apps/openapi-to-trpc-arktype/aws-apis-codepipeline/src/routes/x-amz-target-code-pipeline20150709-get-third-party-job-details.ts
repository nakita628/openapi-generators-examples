import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetThirdPartyJobDetailsInputSchema,
  GetThirdPartyJobDetailsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709GetThirdPartyJobDetailsRouter = t.router({
  postXAmzTargetCodePipeline20150709GetThirdPartyJobDetails: t.procedure
    .input(GetThirdPartyJobDetailsInputSchema)
    .output(GetThirdPartyJobDetailsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
