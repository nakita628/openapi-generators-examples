import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { VirtualNetworkSchema } from '../components'

const t = initTRPC.create()

export const virtualNetworksRouter = t.router({
  getVirtualNetworksId: t.procedure
    .input(type({ id: 'string.uuid', 'include?': 'string[]', 'exclude?': 'string[]' }))
    .output(VirtualNetworkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVirtualNetworksId: t.procedure
    .input(type({ id: 'string.uuid', 'include?': 'string[]', 'exclude?': 'string[]' }))
    .output(VirtualNetworkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
