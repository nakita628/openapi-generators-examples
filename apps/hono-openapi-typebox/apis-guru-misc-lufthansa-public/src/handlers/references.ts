import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AirportResponseSchema } from '../components'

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

export const referencesHandler = new Hono()
  .get(
    '/references/aircraft/:aircraftCode',
    describeRoute({
      description: 'List all aircraft types or one specific aircraft type.',
      operationId: 'ReferencesAircraftByAircraftCodeGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Aircraft',
      tags: ['Reference Data'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ aircraftCode: Type.Optional(Type.String({ default: '33P' })) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(Type.String({ default: '20' })),
          offset: Type.Optional(Type.String({ default: '0' })),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ accept: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/references/airlines/:airlineCode',
    describeRoute({
      description: 'List all airlines or one specific airline.',
      operationId: 'ReferencesAirlinesByAirlineCodeGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Airlines',
      tags: ['Reference Data'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ airlineCode: Type.Optional(Type.String({ default: 'LH' })) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(Type.String({ default: '20' })),
          offset: Type.Optional(Type.String({ default: '0' })),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ accept: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/references/airports/nearest/:latitude,:longitude',
    describeRoute({
      description:
        'List the 5 closest airports to the given latitude and longitude, irrespective of the radius of the reference point.',
      operationId: 'ReferencesAirportsNearestByLatitudeAndLongitudeGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Nearest Airports',
      tags: ['Reference Data'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          latitude: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          longitude: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ lang: Type.Optional(Type.String()) }))),
    validator('header', toStandardSchemaV1(Type.Object({ accept: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/references/airports/:airportCode',
    describeRoute({
      description:
        'List all airports or one specific airport. All airports response is very large. It is possible to request the response in a specific language.',
      operationId: 'ReferencesAirportsByAirportCodeGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AirportResponseSchema)) },
          },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Airports',
      tags: ['Reference Data'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ airportCode: Type.Optional(Type.String({ default: 'TXL' })) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          lang: Type.Optional(Type.String()),
          limit: Type.Optional(Type.String({ default: '20' })),
          offset: Type.Optional(Type.String({ default: '0' })),
          LHoperated: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ accept: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/references/cities/:cityCode',
    describeRoute({
      description:
        'List all cities or one specific city. It is possible to request the response in a specific language.',
      operationId: 'ReferencesCitiesByCityCodeGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Cities',
      tags: ['Reference Data'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ cityCode: Type.Optional(Type.String({ default: 'BER' })) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          lang: Type.Optional(Type.String()),
          limit: Type.Optional(Type.String({ default: '20' })),
          offset: Type.Optional(Type.String({ default: '0' })),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ accept: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/references/countries/:countryCode',
    describeRoute({
      description:
        'List all countries or one specific country. It is possible to request the response in a specific language.',
      operationId: 'ReferencesCountriesByCountryCodeGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Countries',
      tags: ['Reference Data'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ countryCode: Type.Optional(Type.String({ default: 'DK' })) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          lang: Type.Optional(Type.String()),
          limit: Type.Optional(Type.String({ default: '20' })),
          offset: Type.Optional(Type.String({ default: '0' })),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ accept: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
