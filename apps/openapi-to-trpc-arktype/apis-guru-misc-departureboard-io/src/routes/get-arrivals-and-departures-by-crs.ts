import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const getArrivalsAndDeparturesByCRSRouter = t.router({
  getGetArrivalsAndDeparturesByCRSCRS: t.procedure
    .input(
      type({
        CRS: type('string').narrow(
          (data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'),
        ),
        apiKey: 'string',
        'numServices?': 'number.integer',
        'timeOffset?': 'number.integer >= -239 & number.integer <= 119',
        'timeWindow?': 'number.integer >= 0',
        'serviceDetails?': 'boolean',
        'filterStation?': 'string',
        'filterType?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
