import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListSecurityConfigurationsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceListSecurityConfigurationsRouter = t.router({
  postXAmzTargetElasticMapReduceListSecurityConfigurations: t.procedure
    .input(type({ 'Marker?': 'string' }))
    .output(ListSecurityConfigurationsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
