import { initTRPC, TRPCError } from '@trpc/server'
import { GetProtocolsListRequestSchema, GetProtocolsListResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101GetProtocolsListRouter = t.router({
  postXAmzTargetAWSFMS20180101GetProtocolsList: t.procedure
    .input(GetProtocolsListRequestSchema)
    .output(GetProtocolsListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
