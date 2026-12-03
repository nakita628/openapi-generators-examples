import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateAgentRequestSchema, UpdateAgentResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceUpdateAgentRouter = t.router({
  postXAmzTargetFmrsServiceUpdateAgent: t.procedure
    .input(UpdateAgentRequestSchema)
    .output(UpdateAgentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
