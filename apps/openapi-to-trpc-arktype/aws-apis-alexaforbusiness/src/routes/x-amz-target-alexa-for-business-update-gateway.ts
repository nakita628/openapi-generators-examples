import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateGatewayRequestSchema, UpdateGatewayResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessUpdateGatewayRouter = t.router({
  postXAmzTargetAlexaForBusinessUpdateGateway: t.procedure
    .input(UpdateGatewayRequestSchema)
    .output(UpdateGatewayResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
