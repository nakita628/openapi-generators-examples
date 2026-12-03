import { initTRPC, TRPCError } from '@trpc/server'
import { GetDataflowGraphRequestSchema, GetDataflowGraphResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetDataflowGraphRouter = t.router({
  postXAmzTargetAWSGlueGetDataflowGraph: t.procedure
    .input(GetDataflowGraphRequestSchema)
    .output(GetDataflowGraphResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
