import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AgentResponseSchema } from '../components'

const t = initTRPC.create()

export const agentsRouter = t.router({
  getAgentsAgentGid: t.procedure
    .input(
      type({
        agent_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': type(
          "'behavior_guidance' | 'description' | 'name' | 'photo' | 'photo.image_1024x1024' | 'photo.image_128x128' | 'photo.image_21x21' | 'photo.image_27x27' | 'photo.image_36x36' | 'photo.image_60x60' | 'resource_subtype' | 'workspace'",
        ).array(),
      }),
    )
    .output(type({ 'data?': AgentResponseSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
