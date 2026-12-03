import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const operationsHandler = new Hono()
  .get(
    '/operations/flightstatus/arrivals/:airportCode/:fromDateTime',
    describeRoute({
      description:
        'Status of all arrivals at a given airport up to 4 hours from the provided date time.',
      operationId: 'OperationsFlightstatusArrivalsByAirportCodeAndFromDateTimeGet',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.object({})) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Flight Status at Arrival Airport',
      tags: ['Operations'],
    }),
    validator('param', v.object({ airportCode: v.string(), fromDateTime: v.string() })),
    validator('query', v.partial(v.object({ limit: v.string(), offset: v.string() }))),
    validator('header', v.object({ accept: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/operations/flightstatus/departures/:airportCode/:fromDateTime',
    describeRoute({
      description:
        'Status of all departures from a given airport up to 4 hours from the provided date time.',
      operationId: 'OperationsFlightstatusDeparturesByAirportCodeAndFromDateTimeGet',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.object({})) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Flight Status at Departure Airport',
      tags: ['Operations'],
    }),
    validator('param', v.object({ airportCode: v.string(), fromDateTime: v.string() })),
    validator('query', v.partial(v.object({ limit: v.string(), offset: v.string() }))),
    validator('header', v.object({ accept: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/operations/flightstatus/route/:origin/:destination/:date',
    describeRoute({
      description: 'Status of flights between a given origin and destination on a given date.',
      operationId: 'OperationsFlightstatusRouteDateByOriginAndDestinationGet',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.object({})) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Flight Status by Route',
      tags: ['Operations'],
    }),
    validator('param', v.object({ origin: v.string(), destination: v.string(), date: v.string() })),
    validator('query', v.partial(v.object({ limit: v.string(), offset: v.string() }))),
    validator('header', v.object({ accept: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/operations/flightstatus/:flightNumber/:date',
    describeRoute({
      description: 'Status of a particular flight (boarding, delayed, etc.).',
      operationId: 'OperationsFlightstatusByFlightNumberAndDateGet',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.object({})) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Flight Status',
      tags: ['Operations'],
    }),
    validator('param', v.object({ flightNumber: v.string(), date: v.string() })),
    validator('query', v.partial(v.object({ limit: v.string(), offset: v.string() }))),
    validator('header', v.object({ accept: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/operations/schedules/:origin/:destination/:fromDateTime',
    describeRoute({
      description: 'Scheduled flights between given airports on a given date.',
      operationId: 'OperationsSchedulesFromDateTimeByOriginAndDestinationGet',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.object({})) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Flight Schedules',
      tags: ['Operations'],
    }),
    validator(
      'param',
      v.object({ origin: v.string(), destination: v.string(), fromDateTime: v.string() }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          directFlights: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          limit: v.string(),
          offset: v.string(),
        }),
      ),
    ),
    validator('header', v.object({ accept: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
