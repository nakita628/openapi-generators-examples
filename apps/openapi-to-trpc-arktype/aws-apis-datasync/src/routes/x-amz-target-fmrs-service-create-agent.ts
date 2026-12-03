import { initTRPC, TRPCError } from '@trpc/server'
import { CreateAgentRequestSchema, CreateAgentResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceCreateAgentRouter = t.router({
  postXAmzTargetFmrsServiceCreateAgent: t.procedure
    .input(CreateAgentRequestSchema)
    .output(CreateAgentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
