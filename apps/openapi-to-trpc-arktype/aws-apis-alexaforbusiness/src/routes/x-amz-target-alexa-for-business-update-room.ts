import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateRoomRequestSchema, UpdateRoomResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessUpdateRoomRouter = t.router({
  postXAmzTargetAlexaForBusinessUpdateRoom: t.procedure
    .input(UpdateRoomRequestSchema)
    .output(UpdateRoomResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
