import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LegacyChatRequestSchema } from '../components'

const t = initTRPC.create()

export const agentsRouter = t.router({
  postAgentsServerSessionsSessionIdChat: t.procedure
    .input(type({ session_id: 'string', body: LegacyChatRequestSchema }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
