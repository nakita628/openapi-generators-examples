import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { HubsSchema } from '../components'

const t = initTRPC.create()

export const enterpriseHubsRouter = t.router({
  getEnterpriseHubs: t.procedure
    .input(
      type({
        'query?': 'string',
        'sort?': 'string',
        'direction?': "'ASC' | 'DESC'",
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
    .output(HubsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
