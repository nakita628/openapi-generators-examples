import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GatewayARNSchema, ListFileSystemAssociationsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630ListFileSystemAssociationsRouter = t.router({
  postXAmzTargetStorageGateway20130630ListFileSystemAssociations: t.procedure
    .input(type({ 'Limit?': 'string', 'Marker?': 'string', 'GatewayARN?': GatewayARNSchema }))
    .output(ListFileSystemAssociationsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
