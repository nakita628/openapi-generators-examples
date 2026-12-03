import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const operationsRouter = t.router({
  getOperationsFlightstatusArrivalsAirportCodeFromDateTime: t.procedure
    .input(
      type({
        airportCode: 'string',
        fromDateTime: 'string',
        'limit?': 'string',
        'offset?': 'string',
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOperationsFlightstatusDeparturesAirportCodeFromDateTime: t.procedure
    .input(
      type({
        airportCode: 'string',
        fromDateTime: 'string',
        'limit?': 'string',
        'offset?': 'string',
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOperationsFlightstatusRouteOriginDestinationDate: t.procedure
    .input(
      type({
        origin: 'string',
        destination: 'string',
        date: 'string',
        'limit?': 'string',
        'offset?': 'string',
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOperationsFlightstatusFlightNumberDate: t.procedure
    .input(
      type({ flightNumber: 'string', date: 'string', 'limit?': 'string', 'offset?': 'string' }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOperationsSchedulesOriginDestinationFromDateTime: t.procedure
    .input(
      type({
        origin: 'string',
        destination: 'string',
        fromDateTime: 'string',
        'directFlights?': 'boolean',
        'limit?': 'string',
        'offset?': 'string',
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
