import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListGatewaysOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630ListGatewaysRouter = t.router({
  postXAmzTargetStorageGateway20130630ListGateways: t.procedure
    .input(type({ 'Limit?': 'string', 'Marker?': 'string' }))
    .output(ListGatewaysOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
