import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListWorkGroupsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaListWorkGroupsRouter = t.router({
  postXAmzTargetAmazonAthenaListWorkGroups: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListWorkGroupsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
