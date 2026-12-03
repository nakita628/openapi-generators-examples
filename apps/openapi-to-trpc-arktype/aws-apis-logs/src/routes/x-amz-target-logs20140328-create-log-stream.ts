import { initTRPC, TRPCError } from '@trpc/server'
import { CreateLogStreamRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328CreateLogStreamRouter = t.router({
  postXAmzTargetLogs20140328CreateLogStream: t.procedure
    .input(CreateLogStreamRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
