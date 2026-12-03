import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListDomainsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListDomainsRouter = t.router({
  postXAmzTargetSageMakerListDomains: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListDomainsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
