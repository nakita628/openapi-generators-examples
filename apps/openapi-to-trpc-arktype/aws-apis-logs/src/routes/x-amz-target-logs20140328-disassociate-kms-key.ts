import { initTRPC, TRPCError } from '@trpc/server'
import { DisassociateKmsKeyRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328DisassociateKmsKeyRouter = t.router({
  postXAmzTargetLogs20140328DisassociateKmsKey: t.procedure
    .input(DisassociateKmsKeyRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
