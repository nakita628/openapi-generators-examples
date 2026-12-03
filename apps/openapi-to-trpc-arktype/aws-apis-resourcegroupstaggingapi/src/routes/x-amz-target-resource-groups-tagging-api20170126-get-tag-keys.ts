import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetTagKeysOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetResourceGroupsTaggingAPI20170126GetTagKeysRouter = t.router({
  postXAmzTargetResourceGroupsTaggingAPI20170126GetTagKeys: t.procedure
    .input(type({ 'PaginationToken?': 'string' }))
    .output(GetTagKeysOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
