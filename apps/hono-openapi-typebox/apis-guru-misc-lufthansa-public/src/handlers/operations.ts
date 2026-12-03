import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const operationsHandler = new Hono()
  .get(
    '/operations/flightstatus/arrivals/:airportCode/:fromDateTime',
    describeRoute({
      description:
        'Status of all arrivals at a given airport up to 4 hours from the provided date time.',
      operationId: 'OperationsFlightstatusArrivalsByAirportCodeAndFromDateTimeGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Flight Status at Arrival Airport',
      tags: ['Operations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ airportCode: Type.String(), fromDateTime: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ limit: Type.Optional(Type.String()), offset: Type.Optional(Type.String()) }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ accept: Type.String() }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Flight Status at Departure Airport',
      tags: ['Operations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ airportCode: Type.String(), fromDateTime: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ limit: Type.Optional(Type.String()), offset: Type.Optional(Type.String()) }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ accept: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/operations/flightstatus/route/:origin/:destination/:date',
    describeRoute({
      description: 'Status of flights between a given origin and destination on a given date.',
      operationId: 'OperationsFlightstatusRouteDateByOriginAndDestinationGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Flight Status by Route',
      tags: ['Operations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ origin: Type.String(), destination: Type.String(), date: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ limit: Type.Optional(Type.String()), offset: Type.Optional(Type.String()) }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ accept: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/operations/flightstatus/:flightNumber/:date',
    describeRoute({
      description: 'Status of a particular flight (boarding, delayed, etc.).',
      operationId: 'OperationsFlightstatusByFlightNumberAndDateGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Flight Status',
      tags: ['Operations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ flightNumber: Type.String(), date: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ limit: Type.Optional(Type.String()), offset: Type.Optional(Type.String()) }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ accept: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/operations/schedules/:origin/:destination/:fromDateTime',
    describeRoute({
      description: 'Scheduled flights between given airports on a given date.',
      operationId: 'OperationsSchedulesFromDateTimeByOriginAndDestinationGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Flight Schedules',
      tags: ['Operations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          origin: Type.String(),
          destination: Type.String(),
          fromDateTime: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('header', toStandardSchemaV1(Type.Object({ accept: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
