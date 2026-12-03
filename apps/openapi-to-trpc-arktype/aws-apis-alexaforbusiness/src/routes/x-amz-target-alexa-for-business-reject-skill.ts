import { initTRPC, TRPCError } from '@trpc/server'
import { RejectSkillRequestSchema, RejectSkillResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessRejectSkillRouter = t.router({
  postXAmzTargetAlexaForBusinessRejectSkill: t.procedure
    .input(RejectSkillRequestSchema)
    .output(RejectSkillResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
