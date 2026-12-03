import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListTLSInspectionConfigurationsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112ListTLSInspectionConfigurationsRouter = t.router({
  postXAmzTargetNetworkFirewall20201112ListTLSInspectionConfigurations: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListTLSInspectionConfigurationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
