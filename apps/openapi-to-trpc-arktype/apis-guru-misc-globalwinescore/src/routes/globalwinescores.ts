import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const globalwinescoresRouter = t.router({
  getGlobalwinescores: t.procedure
    .input(
      type({
        'wine_id?': 'number.integer[]',
        'vintage?': 'string',
        'color?': "'red' | 'white' | 'pink'",
        'is_primeurs?': 'boolean',
        'lwin?': 'string',
        'lwin_11?': 'string',
        'limit?': 'number.integer >= 0',
        'offset?': 'number.integer >= 0',
        'ordering?': "'date' | '-date' | 'score' | '-score'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGlobalwinescoresLatest: t.procedure
    .input(
      type({
        'wine_id?': 'number.integer[]',
        'vintage?': 'string',
        'color?': "'red' | 'white' | 'pink'",
        'is_primeurs?': 'boolean',
        'lwin?': 'string',
        'lwin_11?': 'string',
        'limit?': 'number.integer >= 0',
        'offset?': 'number.integer >= 0',
        'ordering?': "'date' | '-date' | 'score' | '-score'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
