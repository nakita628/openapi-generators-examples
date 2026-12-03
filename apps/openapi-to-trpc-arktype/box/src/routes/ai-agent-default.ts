import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AiAgentSchema } from '../components'

const t = initTRPC.create()

export const aiAgentDefaultRouter = t.router({
  getAiAgentDefault: t.procedure
    .input(
      type({
        mode: "'ask' | 'text_gen' | 'extract' | 'extract_structured'",
        'language?': 'string',
        'model?': 'string',
      }),
    )
    .output(AiAgentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
