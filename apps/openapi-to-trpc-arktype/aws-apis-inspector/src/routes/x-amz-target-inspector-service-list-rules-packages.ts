import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListRulesPackagesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceListRulesPackagesRouter = t.router({
  postXAmzTargetInspectorServiceListRulesPackages: t.procedure
    .input(type({ 'maxResults?': 'string', 'nextToken?': 'string' }))
    .output(ListRulesPackagesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
