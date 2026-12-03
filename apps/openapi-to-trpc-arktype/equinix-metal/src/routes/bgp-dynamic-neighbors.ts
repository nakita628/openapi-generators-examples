import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BgpDynamicNeighborSchema } from '../components'

const t = initTRPC.create()

export const bgpDynamicNeighborsRouter = t.router({
  getBgpDynamicNeighborsId: t.procedure
    .input(type({ id: 'string.uuid', 'include?': 'string[]', 'exclude?': 'string[]' }))
    .output(BgpDynamicNeighborSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBgpDynamicNeighborsId: t.procedure
    .input(type({ id: 'string.uuid', 'include?': 'string[]', 'exclude?': 'string[]' }))
    .output(BgpDynamicNeighborSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
