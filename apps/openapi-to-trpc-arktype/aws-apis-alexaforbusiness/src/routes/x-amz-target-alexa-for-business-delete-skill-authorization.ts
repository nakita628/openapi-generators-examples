import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteSkillAuthorizationRequestSchema,
  DeleteSkillAuthorizationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessDeleteSkillAuthorizationRouter = t.router({
  postXAmzTargetAlexaForBusinessDeleteSkillAuthorization: t.procedure
    .input(DeleteSkillAuthorizationRequestSchema)
    .output(DeleteSkillAuthorizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
