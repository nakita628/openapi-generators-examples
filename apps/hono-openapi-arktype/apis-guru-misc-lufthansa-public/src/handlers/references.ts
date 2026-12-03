import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { AirportResponseSchema } from '../components'

export const referencesHandler = new Hono()
  .get(
    '/references/aircraft/:aircraftCode',
    describeRoute({
      description: 'List all aircraft types or one specific aircraft type.',
      operationId: 'ReferencesAircraftByAircraftCodeGet',
      responses: {
        '200': { content: { 'application/json': { schema: resolver(type({})) } }, description: '' },
      },
      security: [{ auth: [] }],
      summary: 'Aircraft',
      tags: ['Reference Data'],
    }),
    validator('param', type({ aircraftCode: 'string' })),
    validator('query', type({ 'limit?': 'string', 'offset?': 'string' })),
    validator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/references/airlines/:airlineCode',
    describeRoute({
      description: 'List all airlines or one specific airline.',
      operationId: 'ReferencesAirlinesByAirlineCodeGet',
      responses: {
        '200': { content: { 'application/json': { schema: resolver(type({})) } }, description: '' },
      },
      security: [{ auth: [] }],
      summary: 'Airlines',
      tags: ['Reference Data'],
    }),
    validator('param', type({ airlineCode: 'string' })),
    validator('query', type({ 'limit?': 'string', 'offset?': 'string' })),
    validator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/references/airports/nearest/:latitude,:longitude',
    describeRoute({
      description:
        'List the 5 closest airports to the given latitude and longitude, irrespective of the radius of the reference point.',
      operationId: 'ReferencesAirportsNearestByLatitudeAndLongitudeGet',
      responses: {
        '200': { content: { 'application/json': { schema: resolver(type({})) } }, description: '' },
      },
      security: [{ auth: [] }],
      summary: 'Nearest Airports',
      tags: ['Reference Data'],
    }),
    validator(
      'param',
      type({
        latitude: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        longitude: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('query', type({ 'lang?': 'string' })),
    validator('header', type({ accept: 'string' })),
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
    validator('param', type({ airportCode: 'string' })),
    validator(
      'query',
      type({
        'lang?': 'string',
        'limit?': 'string',
        'offset?': 'string',
        'LHoperated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/references/cities/:cityCode',
    describeRoute({
      description:
        'List all cities or one specific city. It is possible to request the response in a specific language.',
      operationId: 'ReferencesCitiesByCityCodeGet',
      responses: {
        '200': { content: { 'application/json': { schema: resolver(type({})) } }, description: '' },
      },
      security: [{ auth: [] }],
      summary: 'Cities',
      tags: ['Reference Data'],
    }),
    validator('param', type({ cityCode: 'string' })),
    validator('query', type({ 'lang?': 'string', 'limit?': 'string', 'offset?': 'string' })),
    validator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/references/countries/:countryCode',
    describeRoute({
      description:
        'List all countries or one specific country. It is possible to request the response in a specific language.',
      operationId: 'ReferencesCountriesByCountryCodeGet',
      responses: {
        '200': { content: { 'application/json': { schema: resolver(type({})) } }, description: '' },
      },
      security: [{ auth: [] }],
      summary: 'Countries',
      tags: ['Reference Data'],
    }),
    validator('param', type({ countryCode: 'string' })),
    validator('query', type({ 'lang?': 'string', 'limit?': 'string', 'offset?': 'string' })),
    validator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
