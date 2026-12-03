import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const suggestRouter = t.router({
  getSuggestV1Type: t.procedure
    .input(
      type({
        type: "'entity' | 'category' | 'publisher' | 'dataset' | 'question'",
        query: 'string',
        'limit?': 'number',
        'variable_id?': 'string',
        'app_token?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
