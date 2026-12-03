import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteVariableRequestSchema, DeleteVariableResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeDeleteVariableRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeDeleteVariable: t.procedure
    .input(DeleteVariableRequestSchema)
    .output(DeleteVariableResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
