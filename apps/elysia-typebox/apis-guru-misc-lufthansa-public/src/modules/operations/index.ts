import { Elysia } from 'elysia'
import { OperationsModel } from './model'

export const operations = new Elysia()
  .get(
    '/operations/flightstatus/arrivals/:airportCode/:fromDateTime',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: OperationsModel.OperationsFlightstatusArrivalsByAirportCodeAndFromDateTimeGetParams,
      query: OperationsModel.OperationsFlightstatusArrivalsByAirportCodeAndFromDateTimeGetQuery,
      headers: OperationsModel.OperationsFlightstatusArrivalsByAirportCodeAndFromDateTimeGetHeaders,
      response: {
        200: OperationsModel.OperationsFlightstatusArrivalsByAirportCodeAndFromDateTimeGetResponse200,
      },
      detail: {
        tags: ['Operations'],
        summary: 'Flight Status at Arrival Airport',
        description:
          'Status of all arrivals at a given airport up to 4 hours from the provided date time.',
        operationId: 'OperationsFlightstatusArrivalsByAirportCodeAndFromDateTimeGet',
        security: [{ auth: [] }],
      },
    },
  )
  .get(
    '/operations/flightstatus/departures/:airportCode/:fromDateTime',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: OperationsModel.OperationsFlightstatusDeparturesByAirportCodeAndFromDateTimeGetParams,
      query: OperationsModel.OperationsFlightstatusDeparturesByAirportCodeAndFromDateTimeGetQuery,
      headers:
        OperationsModel.OperationsFlightstatusDeparturesByAirportCodeAndFromDateTimeGetHeaders,
      response: {
        200: OperationsModel.OperationsFlightstatusDeparturesByAirportCodeAndFromDateTimeGetResponse200,
      },
      detail: {
        tags: ['Operations'],
        summary: 'Flight Status at Departure Airport',
        description:
          'Status of all departures from a given airport up to 4 hours from the provided date time.',
        operationId: 'OperationsFlightstatusDeparturesByAirportCodeAndFromDateTimeGet',
        security: [{ auth: [] }],
      },
    },
  )
  .get(
    '/operations/flightstatus/route/:origin/:destination/:date',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: OperationsModel.OperationsFlightstatusRouteDateByOriginAndDestinationGetParams,
      query: OperationsModel.OperationsFlightstatusRouteDateByOriginAndDestinationGetQuery,
      headers: OperationsModel.OperationsFlightstatusRouteDateByOriginAndDestinationGetHeaders,
      response: {
        200: OperationsModel.OperationsFlightstatusRouteDateByOriginAndDestinationGetResponse200,
      },
      detail: {
        tags: ['Operations'],
        summary: 'Flight Status by Route',
        description: 'Status of flights between a given origin and destination on a given date.',
        operationId: 'OperationsFlightstatusRouteDateByOriginAndDestinationGet',
        security: [{ auth: [] }],
      },
    },
  )
  .get('/operations/flightstatus/:flightNumber/:date', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: OperationsModel.OperationsFlightstatusByFlightNumberAndDateGetParams,
    query: OperationsModel.OperationsFlightstatusByFlightNumberAndDateGetQuery,
    headers: OperationsModel.OperationsFlightstatusByFlightNumberAndDateGetHeaders,
    response: { 200: OperationsModel.OperationsFlightstatusByFlightNumberAndDateGetResponse200 },
    detail: {
      tags: ['Operations'],
      summary: 'Flight Status',
      description: 'Status of a particular flight (boarding, delayed, etc.).',
      operationId: 'OperationsFlightstatusByFlightNumberAndDateGet',
      security: [{ auth: [] }],
    },
  })
  .get(
    '/operations/schedules/:origin/:destination/:fromDateTime',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: OperationsModel.OperationsSchedulesFromDateTimeByOriginAndDestinationGetParams,
      query: OperationsModel.OperationsSchedulesFromDateTimeByOriginAndDestinationGetQuery,
      headers: OperationsModel.OperationsSchedulesFromDateTimeByOriginAndDestinationGetHeaders,
      response: {
        200: OperationsModel.OperationsSchedulesFromDateTimeByOriginAndDestinationGetResponse200,
      },
      detail: {
        tags: ['Operations'],
        summary: 'Flight Schedules',
        description: 'Scheduled flights between given airports on a given date.',
        operationId: 'OperationsSchedulesFromDateTimeByOriginAndDestinationGet',
        security: [{ auth: [] }],
      },
    },
  )
