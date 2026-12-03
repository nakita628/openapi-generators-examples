import { initTRPC, TRPCError } from '@trpc/server'
import { PutThirdPartyJobSuccessResultInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709PutThirdPartyJobSuccessResultRouter = t.router({
  postXAmzTargetCodePipeline20150709PutThirdPartyJobSuccessResult: t.procedure
    .input(PutThirdPartyJobSuccessResultInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
