import { Hono } from 'hono'
import {
  getOperationsFlightstatusArrivalsAirportCodeFromDateTimeHandler,
  getOperationsFlightstatusDeparturesAirportCodeFromDateTimeHandler,
  getOperationsFlightstatusRouteOriginDestinationDateHandler,
  getOperationsFlightstatusFlightNumberDateHandler,
  getOperationsSchedulesOriginDestinationFromDateTimeHandler,
} from '../routes'

export const operationsHandler = new Hono()
  .get(
    '/operations/flightstatus/arrivals/:airportCode/:fromDateTime',
    getOperationsFlightstatusArrivalsAirportCodeFromDateTimeHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/operations/flightstatus/departures/:airportCode/:fromDateTime',
    getOperationsFlightstatusDeparturesAirportCodeFromDateTimeHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/operations/flightstatus/route/:origin/:destination/:date',
    getOperationsFlightstatusRouteOriginDestinationDateHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/operations/flightstatus/:flightNumber/:date',
    getOperationsFlightstatusFlightNumberDateHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/operations/schedules/:origin/:destination/:fromDateTime',
    getOperationsSchedulesOriginDestinationFromDateTimeHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
