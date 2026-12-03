import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const operationsHandler = new Hono()
  .get(
    '/operations/flightstatus/arrivals/:airportCode/:fromDateTime',
    describeRoute({
      description:
        'Status of all arrivals at a given airport up to 4 hours from the provided date time.',
      operationId: 'OperationsFlightstatusArrivalsByAirportCodeAndFromDateTimeGet',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.object({})) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Flight Status at Arrival Airport',
      tags: ['Operations'],
    }),
    validator('param', z.object({ airportCode: z.string(), fromDateTime: z.string() })),
    validator(
      'query',
      z.object({ limit: z.string().exactOptional(), offset: z.string().exactOptional() }),
    ),
    validator('header', z.object({ accept: z.string() })),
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
          content: { 'application/json': { schema: resolver(z.object({})) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Flight Status at Departure Airport',
      tags: ['Operations'],
    }),
    validator('param', z.object({ airportCode: z.string(), fromDateTime: z.string() })),
    validator(
      'query',
      z.object({ limit: z.string().exactOptional(), offset: z.string().exactOptional() }),
    ),
    validator('header', z.object({ accept: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/operations/flightstatus/route/:origin/:destination/:date',
    describeRoute({
      description: 'Status of flights between a given origin and destination on a given date.',
      operationId: 'OperationsFlightstatusRouteDateByOriginAndDestinationGet',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.object({})) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Flight Status by Route',
      tags: ['Operations'],
    }),
    validator('param', z.object({ origin: z.string(), destination: z.string(), date: z.string() })),
    validator(
      'query',
      z.object({ limit: z.string().exactOptional(), offset: z.string().exactOptional() }),
    ),
    validator('header', z.object({ accept: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/operations/flightstatus/:flightNumber/:date',
    describeRoute({
      description: 'Status of a particular flight (boarding, delayed, etc.).',
      operationId: 'OperationsFlightstatusByFlightNumberAndDateGet',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.object({})) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Flight Status',
      tags: ['Operations'],
    }),
    validator('param', z.object({ flightNumber: z.string(), date: z.string() })),
    validator(
      'query',
      z.object({ limit: z.string().exactOptional(), offset: z.string().exactOptional() }),
    ),
    validator('header', z.object({ accept: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/operations/schedules/:origin/:destination/:fromDateTime',
    describeRoute({
      description: 'Scheduled flights between given airports on a given date.',
      operationId: 'OperationsSchedulesFromDateTimeByOriginAndDestinationGet',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.object({})) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Flight Schedules',
      tags: ['Operations'],
    }),
    validator(
      'param',
      z.object({ origin: z.string(), destination: z.string(), fromDateTime: z.string() }),
    ),
    validator(
      'query',
      z.object({
        directFlights: z.stringbool().exactOptional(),
        limit: z.string().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ accept: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
