import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { TflApiPresentationEntitiesSearchResponseSchema } from '../components'

export const searchHandler = new Hono()
  .get(
    '/Search',
    describeRoute({
      deprecated: false,
      operationId: 'Search_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(TflApiPresentationEntitiesSearchResponseSchema),
            },
            'application/xml': { schema: resolver(TflApiPresentationEntitiesSearchResponseSchema) },
            'text/json': { schema: resolver(TflApiPresentationEntitiesSearchResponseSchema) },
            'text/xml': { schema: resolver(TflApiPresentationEntitiesSearchResponseSchema) },
          },
          description: 'OK',
        },
      },
      summary:
        'Search the site for occurrences of the query string. The maximum number of results returned is equal to the maximum page size\r\n            of 100. To return subsequent pages, use the paginated overload.',
      tags: ['Search'],
    }),
    validator('query', type({ query: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Search/BusSchedules',
    describeRoute({
      deprecated: false,
      operationId: 'Search_BusSchedules',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(TflApiPresentationEntitiesSearchResponseSchema),
            },
            'application/xml': { schema: resolver(TflApiPresentationEntitiesSearchResponseSchema) },
            'text/json': { schema: resolver(TflApiPresentationEntitiesSearchResponseSchema) },
            'text/xml': { schema: resolver(TflApiPresentationEntitiesSearchResponseSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Searches the bus schedules folder on S3 for a given bus number.',
      tags: ['Search'],
    }),
    validator('query', type({ query: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Search/Meta/Categories',
    describeRoute({
      deprecated: false,
      operationId: 'Search_MetaCategories',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('string[]')) },
            'application/xml': { schema: resolver(type('string[]')) },
            'text/json': { schema: resolver(type('string[]')) },
            'text/xml': { schema: resolver(type('string[]')) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the available search categories.',
      tags: ['Search'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Search/Meta/SearchProviders',
    describeRoute({
      deprecated: false,
      operationId: 'Search_MetaSearchProviders',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('string[]')) },
            'application/xml': { schema: resolver(type('string[]')) },
            'text/json': { schema: resolver(type('string[]')) },
            'text/xml': { schema: resolver(type('string[]')) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the available searchProvider names.',
      tags: ['Search'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Search/Meta/Sorts',
    describeRoute({
      deprecated: false,
      operationId: 'Search_MetaSorts',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('string[]')) },
            'application/xml': { schema: resolver(type('string[]')) },
            'text/json': { schema: resolver(type('string[]')) },
            'text/xml': { schema: resolver(type('string[]')) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the available sorting options.',
      tags: ['Search'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
