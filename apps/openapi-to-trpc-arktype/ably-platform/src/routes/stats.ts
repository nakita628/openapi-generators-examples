import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const statsRouter = t.router({
  getStats: t.procedure
    .input(
      type({
        'format?': "'json' | 'jsonp' | 'msgpack' | 'html'",
        'start?': 'string',
        'limit?': 'number.integer',
        'end?': 'string',
        'direction?': "'forwards' | 'backwards'",
        'unit?': "'minute' | 'hour' | 'day' | 'month'",
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
