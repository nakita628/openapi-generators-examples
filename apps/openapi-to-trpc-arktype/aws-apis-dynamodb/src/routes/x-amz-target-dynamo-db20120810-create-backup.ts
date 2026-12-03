import { initTRPC, TRPCError } from '@trpc/server'
import { CreateBackupInputSchema, CreateBackupOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810CreateBackupRouter = t.router({
  postXAmzTargetDynamoDB20120810CreateBackup: t.procedure
    .input(CreateBackupInputSchema)
    .output(CreateBackupOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
