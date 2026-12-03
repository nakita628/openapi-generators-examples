import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListOrganizationsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceListOrganizationsRouter = t.router({
  postXAmzTargetWorkMailServiceListOrganizations: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListOrganizationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
