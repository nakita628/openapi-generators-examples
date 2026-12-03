import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GatewayARNSchema, ListVolumesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630ListVolumesRouter = t.router({
  postXAmzTargetStorageGateway20130630ListVolumes: t.procedure
    .input(type({ 'Limit?': 'string', 'Marker?': 'string', 'GatewayARN?': GatewayARNSchema }))
    .output(ListVolumesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
