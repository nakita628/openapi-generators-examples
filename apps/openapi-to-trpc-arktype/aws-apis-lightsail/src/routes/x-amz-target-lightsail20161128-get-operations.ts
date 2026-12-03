import { initTRPC, TRPCError } from '@trpc/server'
import { GetOperationsRequestSchema, GetOperationsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetOperationsRouter = t.router({
  postXAmzTargetLightsail20161128GetOperations: t.procedure
    .input(GetOperationsRequestSchema)
    .output(GetOperationsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
