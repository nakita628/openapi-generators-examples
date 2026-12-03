import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SREMemorySchema } from '../components'

const t = initTRPC.create()

export const sreAgentRouter = t.router({
  getSreAgentMemories: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'service_id?': 'string',
        'incident_id?': 'string',
        'type?': "'runbook' | 'service_profile' | 'incident_playbook'",
      }),
    )
    .output(type({ memories: type(SREMemorySchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSreAgentMemoriesId: t.procedure
    .input(
      type({
        id: 'string',
        memory: type({ content: type('string').describe('The content of the SRE memory.') }),
      }),
    )
    .output(type({ memory: SREMemorySchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSreAgentMemoriesId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
