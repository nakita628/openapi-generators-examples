import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteProtocolsListRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101DeleteProtocolsListRouter = t.router({
  postXAmzTargetAWSFMS20180101DeleteProtocolsList: t.procedure
    .input(DeleteProtocolsListRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
