import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteListRequestSchema, DeleteListResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeDeleteListRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeDeleteList: t.procedure
    .input(DeleteListRequestSchema)
    .output(DeleteListResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
