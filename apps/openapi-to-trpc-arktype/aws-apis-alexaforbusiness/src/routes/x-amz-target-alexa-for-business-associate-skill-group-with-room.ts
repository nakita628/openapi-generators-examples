import { initTRPC, TRPCError } from '@trpc/server'
import {
  AssociateSkillGroupWithRoomRequestSchema,
  AssociateSkillGroupWithRoomResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessAssociateSkillGroupWithRoomRouter = t.router({
  postXAmzTargetAlexaForBusinessAssociateSkillGroupWithRoom: t.procedure
    .input(AssociateSkillGroupWithRoomRequestSchema)
    .output(AssociateSkillGroupWithRoomResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
