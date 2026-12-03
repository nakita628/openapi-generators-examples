import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const healthRouter = t.router({
  getHealthCheck: t.procedure
    .output(
      type({
        'allGood?': type('boolean | null').describe('**indicator**: `true` signifies health'),
        'capiOk?': type('boolean | null').describe('**indicator**: `true` signifies health'),
        'dbOk?': type('boolean | null').describe('**indicator**: `true` signifies health'),
        'memcachedOk?': type('boolean | null').describe('**indicator**: `true` signifies health'),
        'message?': type('string | null').describe(
          '**natural-language description** of any issues regarding the health of the API',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
