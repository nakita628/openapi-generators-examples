import { initTRPC, TRPCError } from '@trpc/server'
import { ListBackupsInputSchema, ListBackupsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810ListBackupsRouter = t.router({
  postXAmzTargetDynamoDB20120810ListBackups: t.procedure
    .input(ListBackupsInputSchema)
    .output(ListBackupsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
