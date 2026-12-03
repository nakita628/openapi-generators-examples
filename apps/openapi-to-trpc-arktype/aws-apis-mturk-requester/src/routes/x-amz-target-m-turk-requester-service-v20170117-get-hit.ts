import { initTRPC, TRPCError } from '@trpc/server'
import { GetHITRequestSchema, GetHITResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117GetHITRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117GetHIT: t.procedure
    .input(GetHITRequestSchema)
    .output(GetHITResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
