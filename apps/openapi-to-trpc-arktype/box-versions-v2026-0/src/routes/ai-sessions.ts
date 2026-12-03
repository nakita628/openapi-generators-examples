import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AiSessionsSchema } from '../components'

const t = initTRPC.create()

export const aiSessionsRouter = t.router({
  getAiSessions: t.procedure
    .input(
      type({
        source: "'api'",
        'marker?': 'string',
        'sort?': "'created_at' | 'updated_at' | 'name'",
        'direction?': "'asc' | 'desc'",
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'client_ids?': 'string[]',
      }),
    )
    .output(AiSessionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAiSessionsAiSessionId: t.procedure.input(type({ ai_session_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
