import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const helpRouter = t.router({
  getHelpCountries: t.procedure
    .input(type({ 'format?': "'json' | 'xml'" }))
    .output(
      type(
        type({
          'alpha-2-code?': 'string',
          'alpha-3-code?': 'string',
          'latitude?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          'longitude?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'name?': 'string',
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
