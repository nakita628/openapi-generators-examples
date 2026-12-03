import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
              schema: resolver(
                Schema.toStandardSchemaV1(TflApiPresentationEntitiesSearchResponseSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(TflApiPresentationEntitiesSearchResponseSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(TflApiPresentationEntitiesSearchResponseSchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(TflApiPresentationEntitiesSearchResponseSchema),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Search the site for occurrences of the query string. The maximum number of results returned is equal to the maximum page size\r\n            of 100. To return subsequent pages, use the paginated overload.',
      tags: ['Search'],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String }))),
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
              schema: resolver(
                Schema.toStandardSchemaV1(TflApiPresentationEntitiesSearchResponseSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(TflApiPresentationEntitiesSearchResponseSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(TflApiPresentationEntitiesSearchResponseSchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(TflApiPresentationEntitiesSearchResponseSchema),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Searches the bus schedules folder on S3 for a given bus number.',
      tags: ['Search'],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String }))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the available sorting options.',
      tags: ['Search'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
