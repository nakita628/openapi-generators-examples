import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const operationsHandler = new Hono()
  .get(
    '/operations/flightstatus/arrivals/:airportCode/:fromDateTime',
    sValidator('param', type({ airportCode: 'string', fromDateTime: 'string' })),
    sValidator('query', type({ 'limit?': 'string', 'offset?': 'string' })),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/operations/flightstatus/departures/:airportCode/:fromDateTime',
    sValidator('param', type({ airportCode: 'string', fromDateTime: 'string' })),
    sValidator('query', type({ 'limit?': 'string', 'offset?': 'string' })),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/operations/flightstatus/route/:origin/:destination/:date',
    sValidator('param', type({ origin: 'string', destination: 'string', date: 'string' })),
    sValidator('query', type({ 'limit?': 'string', 'offset?': 'string' })),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/operations/flightstatus/:flightNumber/:date',
    sValidator('param', type({ flightNumber: 'string', date: 'string' })),
    sValidator('query', type({ 'limit?': 'string', 'offset?': 'string' })),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/operations/schedules/:origin/:destination/:fromDateTime',
    sValidator('param', type({ origin: 'string', destination: 'string', fromDateTime: 'string' })),
    sValidator(
      'query',
      type({
        'directFlights?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': 'string',
        'offset?': 'string',
      }),
    ),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
