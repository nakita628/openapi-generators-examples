import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListRootsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128ListRootsRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128ListRoots: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListRootsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
