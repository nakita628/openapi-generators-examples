import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const promotionsRouter = t.router({
  getPromotionsPriceoffersFlightsOndOriginDestination: t.procedure
    .input(
      type({
        origin: 'string',
        destination: 'string',
        departureDate: 'string',
        returnDate: 'string',
        'service?': 'string',
      }),
    )
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
