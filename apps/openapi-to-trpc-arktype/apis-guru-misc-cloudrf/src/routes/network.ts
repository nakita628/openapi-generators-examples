import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const networkRouter = t.router({
  getNetwork: t.procedure
    .input(
      type({
        net: 'string',
        nam: 'string',
        lat: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        lon: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        alt: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'rxg?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
