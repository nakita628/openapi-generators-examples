import { initTRPC, TRPCError } from '@trpc/server'
import { ShutdownGatewayInputSchema, ShutdownGatewayOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630ShutdownGatewayRouter = t.router({
  postXAmzTargetStorageGateway20130630ShutdownGateway: t.procedure
    .input(ShutdownGatewayInputSchema)
    .output(ShutdownGatewayOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
