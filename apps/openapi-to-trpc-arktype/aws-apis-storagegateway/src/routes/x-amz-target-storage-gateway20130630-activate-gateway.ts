import { initTRPC, TRPCError } from '@trpc/server'
import { ActivateGatewayInputSchema, ActivateGatewayOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630ActivateGatewayRouter = t.router({
  postXAmzTargetStorageGateway20130630ActivateGateway: t.procedure
    .input(ActivateGatewayInputSchema)
    .output(ActivateGatewayOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
