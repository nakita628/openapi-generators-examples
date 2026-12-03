import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const operationsHandler = new Hono()
  .get(
    '/operations/flightstatus/arrivals/:airportCode/:fromDateTime',
    describeRoute({
      description:
        'Status of all arrivals at a given airport up to 4 hours from the provided date time.',
      operationId: 'OperationsFlightstatusArrivalsByAirportCodeAndFromDateTimeGet',
      responses: {
        '200': { content: { 'application/json': { schema: resolver(type({})) } }, description: '' },
      },
      security: [{ auth: [] }],
      summary: 'Flight Status at Arrival Airport',
      tags: ['Operations'],
    }),
    validator('param', type({ airportCode: 'string', fromDateTime: 'string' })),
    validator('query', type({ 'limit?': 'string', 'offset?': 'string' })),
    validator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/operations/flightstatus/departures/:airportCode/:fromDateTime',
    describeRoute({
      description:
        'Status of all departures from a given airport up to 4 hours from the provided date time.',
      operationId: 'OperationsFlightstatusDeparturesByAirportCodeAndFromDateTimeGet',
      responses: {
        '200': { content: { 'application/json': { schema: resolver(type({})) } }, description: '' },
      },
      security: [{ auth: [] }],
      summary: 'Flight Status at Departure Airport',
      tags: ['Operations'],
    }),
    validator('param', type({ airportCode: 'string', fromDateTime: 'string' })),
    validator('query', type({ 'limit?': 'string', 'offset?': 'string' })),
    validator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/operations/flightstatus/route/:origin/:destination/:date',
    describeRoute({
      description: 'Status of flights between a given origin and destination on a given date.',
      operationId: 'OperationsFlightstatusRouteDateByOriginAndDestinationGet',
      responses: {
        '200': { content: { 'application/json': { schema: resolver(type({})) } }, description: '' },
      },
      security: [{ auth: [] }],
      summary: 'Flight Status by Route',
      tags: ['Operations'],
    }),
    validator('param', type({ origin: 'string', destination: 'string', date: 'string' })),
    validator('query', type({ 'limit?': 'string', 'offset?': 'string' })),
    validator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/operations/flightstatus/:flightNumber/:date',
    describeRoute({
      description: 'Status of a particular flight (boarding, delayed, etc.).',
      operationId: 'OperationsFlightstatusByFlightNumberAndDateGet',
      responses: {
        '200': { content: { 'application/json': { schema: resolver(type({})) } }, description: '' },
      },
      security: [{ auth: [] }],
      summary: 'Flight Status',
      tags: ['Operations'],
    }),
    validator('param', type({ flightNumber: 'string', date: 'string' })),
    validator('query', type({ 'limit?': 'string', 'offset?': 'string' })),
    validator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/operations/schedules/:origin/:destination/:fromDateTime',
    describeRoute({
      description: 'Scheduled flights between given airports on a given date.',
      operationId: 'OperationsSchedulesFromDateTimeByOriginAndDestinationGet',
      responses: {
        '200': { content: { 'application/json': { schema: resolver(type({})) } }, description: '' },
      },
      security: [{ auth: [] }],
      summary: 'Flight Schedules',
      tags: ['Operations'],
    }),
    validator('param', type({ origin: 'string', destination: 'string', fromDateTime: 'string' })),
    validator(
      'query',
      type({
        'directFlights?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': 'string',
        'offset?': 'string',
      }),
    ),
    validator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
