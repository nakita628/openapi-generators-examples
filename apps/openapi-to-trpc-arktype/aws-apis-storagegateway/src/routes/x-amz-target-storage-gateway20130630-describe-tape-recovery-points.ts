import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeTapeRecoveryPointsOutputSchema, GatewayARNSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DescribeTapeRecoveryPointsRouter = t.router({
  postXAmzTargetStorageGateway20130630DescribeTapeRecoveryPoints: t.procedure
    .input(type({ 'Limit?': 'string', 'Marker?': 'string', GatewayARN: GatewayARNSchema }))
    .output(DescribeTapeRecoveryPointsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
