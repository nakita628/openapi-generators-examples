import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListDatasetGroupsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeListDatasetGroupsRouter = t.router({
  postXAmzTargetAmazonPersonalizeListDatasetGroups: t.procedure
    .input(type({ 'maxResults?': 'string', 'nextToken?': 'string' }))
    .output(ListDatasetGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
