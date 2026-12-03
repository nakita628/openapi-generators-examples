import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { AirportResponseSchema } from '../components'

export const referencesHandler = new Hono()
  .get(
    '/references/aircraft/:aircraftCode',
    describeRoute({
      description: 'List all aircraft types or one specific aircraft type.',
      operationId: 'ReferencesAircraftByAircraftCodeGet',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.object({})) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Aircraft',
      tags: ['Reference Data'],
    }),
    validator('param', z.object({ aircraftCode: z.string().default('33P') })),
    validator(
      'query',
      z.object({
        limit: z.string().default('20').exactOptional(),
        offset: z.string().default('0').exactOptional(),
      }),
    ),
    validator('header', z.object({ accept: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/references/airlines/:airlineCode',
    describeRoute({
      description: 'List all airlines or one specific airline.',
      operationId: 'ReferencesAirlinesByAirlineCodeGet',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.object({})) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Airlines',
      tags: ['Reference Data'],
    }),
    validator('param', z.object({ airlineCode: z.string().default('LH') })),
    validator(
      'query',
      z.object({
        limit: z.string().default('20').exactOptional(),
        offset: z.string().default('0').exactOptional(),
      }),
    ),
    validator('header', z.object({ accept: z.string() })),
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
          content: { 'application/json': { schema: resolver(z.object({})) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Nearest Airports',
      tags: ['Reference Data'],
    }),
    validator(
      'param',
      z.object({
        latitude: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        longitude: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('query', z.object({ lang: z.string().exactOptional() })),
    validator('header', z.object({ accept: z.string() })),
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
    validator('param', z.object({ airportCode: z.string().default('TXL') })),
    validator(
      'query',
      z.object({
        lang: z.string().exactOptional(),
        limit: z.string().default('20').exactOptional(),
        offset: z.string().default('0').exactOptional(),
        LHoperated: z.stringbool().exactOptional(),
      }),
    ),
    validator('header', z.object({ accept: z.string() })),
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
          content: { 'application/json': { schema: resolver(z.object({})) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Cities',
      tags: ['Reference Data'],
    }),
    validator('param', z.object({ cityCode: z.string().default('BER') })),
    validator(
      'query',
      z.object({
        lang: z.string().exactOptional(),
        limit: z.string().default('20').exactOptional(),
        offset: z.string().default('0').exactOptional(),
      }),
    ),
    validator('header', z.object({ accept: z.string() })),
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
          content: { 'application/json': { schema: resolver(z.object({})) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Countries',
      tags: ['Reference Data'],
    }),
    validator('param', z.object({ countryCode: z.string().default('DK') })),
    validator(
      'query',
      z.object({
        lang: z.string().exactOptional(),
        limit: z.string().default('20').exactOptional(),
        offset: z.string().default('0').exactOptional(),
      }),
    ),
    validator('header', z.object({ accept: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
