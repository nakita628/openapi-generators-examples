import { initTRPC, TRPCError } from '@trpc/server'
import {
  AssociateSkillWithSkillGroupRequestSchema,
  AssociateSkillWithSkillGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessAssociateSkillWithSkillGroupRouter = t.router({
  postXAmzTargetAlexaForBusinessAssociateSkillWithSkillGroup: t.procedure
    .input(AssociateSkillWithSkillGroupRequestSchema)
    .output(AssociateSkillWithSkillGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
