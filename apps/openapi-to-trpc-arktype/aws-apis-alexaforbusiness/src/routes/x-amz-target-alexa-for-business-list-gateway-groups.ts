import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListGatewayGroupsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessListGatewayGroupsRouter = t.router({
  postXAmzTargetAlexaForBusinessListGatewayGroups: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListGatewayGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
