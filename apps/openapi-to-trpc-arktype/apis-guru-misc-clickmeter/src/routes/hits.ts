import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ApiCoreDtoClickStreamHitListPageSchema } from '../components'

const t = initTRPC.create()

export const hitsRouter = t.router({
  getHits: t.procedure
    .input(
      type({
        timeframe:
          "'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'custom'",
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'string',
        'fromDay?': 'string',
        'toDay?': 'string',
        'filter?': "'spiders' | 'uniques' | 'nonuniques' | 'conversions'",
      }),
    )
    .output(ApiCoreDtoClickStreamHitListPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
