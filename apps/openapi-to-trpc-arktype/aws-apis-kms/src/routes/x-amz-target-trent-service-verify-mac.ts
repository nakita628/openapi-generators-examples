import { initTRPC, TRPCError } from '@trpc/server'
import { VerifyMacRequestSchema, VerifyMacResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceVerifyMacRouter = t.router({
  postXAmzTargetTrentServiceVerifyMac: t.procedure
    .input(VerifyMacRequestSchema)
    .output(VerifyMacResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
