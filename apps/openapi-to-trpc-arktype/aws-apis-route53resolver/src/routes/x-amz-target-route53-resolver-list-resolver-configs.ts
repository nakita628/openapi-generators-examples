import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListResolverConfigsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverListResolverConfigsRouter = t.router({
  postXAmzTargetRoute53ResolverListResolverConfigs: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListResolverConfigsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
