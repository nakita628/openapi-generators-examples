import { initTRPC, TRPCError } from '@trpc/server'
import { GetRoomRequestSchema, GetRoomResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessGetRoomRouter = t.router({
  postXAmzTargetAlexaForBusinessGetRoom: t.procedure
    .input(GetRoomRequestSchema)
    .output(GetRoomResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
