import { initTRPC, TRPCError } from '@trpc/server'
import { GetSkillGroupRequestSchema, GetSkillGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessGetSkillGroupRouter = t.router({
  postXAmzTargetAlexaForBusinessGetSkillGroup: t.procedure
    .input(GetSkillGroupRequestSchema)
    .output(GetSkillGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
