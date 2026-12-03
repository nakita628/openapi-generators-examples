import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { AirportResponseSchema } from '../components'

export const referencesHandler = new Hono()
  .get(
    '/references/aircraft/:aircraftCode',
    describeRoute({
      description: 'List all aircraft types or one specific aircraft type.',
      operationId: 'ReferencesAircraftByAircraftCodeGet',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.object({})) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Aircraft',
      tags: ['Reference Data'],
    }),
    validator('param', v.object({ aircraftCode: v.optional(v.string(), '33P') })),
    validator(
      'query',
      v.object({ limit: v.optional(v.string(), '20'), offset: v.optional(v.string(), '0') }),
    ),
    validator('header', v.object({ accept: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/references/airlines/:airlineCode',
    describeRoute({
      description: 'List all airlines or one specific airline.',
      operationId: 'ReferencesAirlinesByAirlineCodeGet',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.object({})) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Airlines',
      tags: ['Reference Data'],
    }),
    validator('param', v.object({ airlineCode: v.optional(v.string(), 'LH') })),
    validator(
      'query',
      v.object({ limit: v.optional(v.string(), '20'), offset: v.optional(v.string(), '0') }),
    ),
    validator('header', v.object({ accept: v.string() })),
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
          content: { 'application/json': { schema: resolver(v.object({})) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Nearest Airports',
      tags: ['Reference Data'],
    }),
    validator(
      'param',
      v.object({
        latitude: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        longitude: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ lang: v.string() }))),
    validator('header', v.object({ accept: v.string() })),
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
          content: { 'application/json': { schema: resolver(AirportResponseSchema) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Airports',
      tags: ['Reference Data'],
    }),
    validator('param', v.object({ airportCode: v.optional(v.string(), 'TXL') })),
    validator(
      'query',
      v.object({
        lang: v.optional(v.string()),
        limit: v.optional(v.string(), '20'),
        offset: v.optional(v.string(), '0'),
        LHoperated: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    validator('header', v.object({ accept: v.string() })),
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
          content: { 'application/json': { schema: resolver(v.object({})) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Cities',
      tags: ['Reference Data'],
    }),
    validator('param', v.object({ cityCode: v.optional(v.string(), 'BER') })),
    validator(
      'query',
      v.object({
        lang: v.optional(v.string()),
        limit: v.optional(v.string(), '20'),
        offset: v.optional(v.string(), '0'),
      }),
    ),
    validator('header', v.object({ accept: v.string() })),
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
          content: { 'application/json': { schema: resolver(v.object({})) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Countries',
      tags: ['Reference Data'],
    }),
    validator('param', v.object({ countryCode: v.optional(v.string(), 'DK') })),
    validator(
      'query',
      v.object({
        lang: v.optional(v.string()),
        limit: v.optional(v.string(), '20'),
        offset: v.optional(v.string(), '0'),
      }),
    ),
    validator('header', v.object({ accept: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
