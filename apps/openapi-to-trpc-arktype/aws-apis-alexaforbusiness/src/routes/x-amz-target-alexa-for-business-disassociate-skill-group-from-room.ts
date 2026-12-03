import { initTRPC, TRPCError } from '@trpc/server'
import {
  DisassociateSkillGroupFromRoomRequestSchema,
  DisassociateSkillGroupFromRoomResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessDisassociateSkillGroupFromRoomRouter = t.router({
  postXAmzTargetAlexaForBusinessDisassociateSkillGroupFromRoom: t.procedure
    .input(DisassociateSkillGroupFromRoomRequestSchema)
    .output(DisassociateSkillGroupFromRoomResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
