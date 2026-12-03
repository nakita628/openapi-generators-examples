import { initTRPC, TRPCError } from '@trpc/server'
import { StartStreamEncryptionInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesis20131202StartStreamEncryptionRouter = t.router({
  postXAmzTargetKinesis20131202StartStreamEncryption: t.procedure
    .input(StartStreamEncryptionInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
