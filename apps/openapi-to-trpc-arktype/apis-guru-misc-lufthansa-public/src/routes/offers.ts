import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const offersRouter = t.router({
  getOffersLoungesLocation: t.procedure
    .input(
      type({
        location: 'string',
        'cabinClass?': 'string',
        'tierCode?': 'string',
        'lang?': 'string',
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOffersSeatmapsFlightNumberOriginDestinationDateCabinClass: t.procedure
    .input(
      type({
        flightNumber: 'string',
        origin: 'string',
        destination: 'string',
        date: 'string',
        cabinClass: 'string',
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
