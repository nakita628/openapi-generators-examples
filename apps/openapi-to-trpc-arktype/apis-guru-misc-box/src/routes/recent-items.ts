import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { RecentItemsSchema } from '../components'

const t = initTRPC.create()

export const recentItemsRouter = t.router({
  getRecentItems: t.procedure
    .input(
      type({
        'fields?': 'string[]',
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'marker?': 'string',
      }),
    )
    .output(RecentItemsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
