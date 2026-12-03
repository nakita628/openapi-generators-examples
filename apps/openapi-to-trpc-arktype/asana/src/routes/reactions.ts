import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NextPageSchema, ReactionCompactSchema } from '../components'

const t = initTRPC.create()

export const reactionsRouter = t.router({
  getReactions: t.procedure
    .input(
      type({
        'opt_pretty?': 'boolean',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'offset?': 'string',
        target: 'string',
        emoji_base: 'string',
      }),
    )
    .output(type({ 'data?': type(ReactionCompactSchema).array(), 'next_page?': NextPageSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
