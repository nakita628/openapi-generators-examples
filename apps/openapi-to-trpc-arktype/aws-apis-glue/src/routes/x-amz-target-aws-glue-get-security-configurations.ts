import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetSecurityConfigurationsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetSecurityConfigurationsRouter = t.router({
  postXAmzTargetAWSGlueGetSecurityConfigurations: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(GetSecurityConfigurationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
