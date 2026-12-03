import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const operationsHandler = new Hono()
  .get(
    '/operations/flightstatus/arrivals/:airportCode/:fromDateTime',
    sValidator('param', z.object({ airportCode: z.string(), fromDateTime: z.string() })),
    sValidator(
      'query',
      z.object({ limit: z.string().exactOptional(), offset: z.string().exactOptional() }),
    ),
    sValidator('header', z.object({ accept: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/operations/flightstatus/departures/:airportCode/:fromDateTime',
    sValidator('param', z.object({ airportCode: z.string(), fromDateTime: z.string() })),
    sValidator(
      'query',
      z.object({ limit: z.string().exactOptional(), offset: z.string().exactOptional() }),
    ),
    sValidator('header', z.object({ accept: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/operations/flightstatus/route/:origin/:destination/:date',
    sValidator(
      'param',
      z.object({ origin: z.string(), destination: z.string(), date: z.string() }),
    ),
    sValidator(
      'query',
      z.object({ limit: z.string().exactOptional(), offset: z.string().exactOptional() }),
    ),
    sValidator('header', z.object({ accept: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/operations/flightstatus/:flightNumber/:date',
    sValidator('param', z.object({ flightNumber: z.string(), date: z.string() })),
    sValidator(
      'query',
      z.object({ limit: z.string().exactOptional(), offset: z.string().exactOptional() }),
    ),
    sValidator('header', z.object({ accept: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/operations/schedules/:origin/:destination/:fromDateTime',
    sValidator(
      'param',
      z.object({ origin: z.string(), destination: z.string(), fromDateTime: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        directFlights: z.stringbool().exactOptional(),
        limit: z.string().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ accept: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
