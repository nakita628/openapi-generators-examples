import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { HubItemsSchema } from '../components'

const t = initTRPC.create()

export const hubItemsRouter = t.router({
  getHubItems: t.procedure
    .input(
      type({
        hub_id: 'string',
        'parent_id?': 'string',
        'marker?': 'string',
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      }),
    )
    .output(HubItemsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
