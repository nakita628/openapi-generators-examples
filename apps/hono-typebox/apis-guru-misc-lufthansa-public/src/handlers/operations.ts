import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const operationsHandler = new Hono()
  .get(
    '/operations/flightstatus/arrivals/:airportCode/:fromDateTime',
    tbValidator('param', Type.Object({ airportCode: Type.String(), fromDateTime: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ limit: Type.Optional(Type.String()), offset: Type.Optional(Type.String()) }),
    ),
    tbValidator('header', Type.Object({ accept: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/operations/flightstatus/departures/:airportCode/:fromDateTime',
    tbValidator('param', Type.Object({ airportCode: Type.String(), fromDateTime: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ limit: Type.Optional(Type.String()), offset: Type.Optional(Type.String()) }),
    ),
    tbValidator('header', Type.Object({ accept: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/operations/flightstatus/route/:origin/:destination/:date',
    tbValidator(
      'param',
      Type.Object({ origin: Type.String(), destination: Type.String(), date: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({ limit: Type.Optional(Type.String()), offset: Type.Optional(Type.String()) }),
    ),
    tbValidator('header', Type.Object({ accept: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/operations/flightstatus/:flightNumber/:date',
    tbValidator('param', Type.Object({ flightNumber: Type.String(), date: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ limit: Type.Optional(Type.String()), offset: Type.Optional(Type.String()) }),
    ),
    tbValidator('header', Type.Object({ accept: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/operations/schedules/:origin/:destination/:fromDateTime',
    tbValidator(
      'param',
      Type.Object({
        origin: Type.String(),
        destination: Type.String(),
        fromDateTime: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        directFlights: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        limit: Type.Optional(Type.String()),
        offset: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ accept: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
