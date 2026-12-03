import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const operationsHandler = new Hono()
  .get(
    '/operations/flightstatus/arrivals/:airportCode/:fromDateTime',
    sValidator('param', v.object({ airportCode: v.string(), fromDateTime: v.string() })),
    sValidator('query', v.partial(v.object({ limit: v.string(), offset: v.string() }))),
    sValidator('header', v.object({ accept: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/operations/flightstatus/departures/:airportCode/:fromDateTime',
    sValidator('param', v.object({ airportCode: v.string(), fromDateTime: v.string() })),
    sValidator('query', v.partial(v.object({ limit: v.string(), offset: v.string() }))),
    sValidator('header', v.object({ accept: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/operations/flightstatus/route/:origin/:destination/:date',
    sValidator(
      'param',
      v.object({ origin: v.string(), destination: v.string(), date: v.string() }),
    ),
    sValidator('query', v.partial(v.object({ limit: v.string(), offset: v.string() }))),
    sValidator('header', v.object({ accept: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/operations/flightstatus/:flightNumber/:date',
    sValidator('param', v.object({ flightNumber: v.string(), date: v.string() })),
    sValidator('query', v.partial(v.object({ limit: v.string(), offset: v.string() }))),
    sValidator('header', v.object({ accept: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/operations/schedules/:origin/:destination/:fromDateTime',
    sValidator(
      'param',
      v.object({ origin: v.string(), destination: v.string(), fromDateTime: v.string() }),
    ),
    sValidator(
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
    sValidator('header', v.object({ accept: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
