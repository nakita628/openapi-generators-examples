import { initTRPC, TRPCError } from '@trpc/server'
import { StartQueryRequestSchema, StartQueryResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328StartQueryRouter = t.router({
  postXAmzTargetLogs20140328StartQuery: t.procedure
    .input(StartQueryRequestSchema)
    .output(StartQueryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
