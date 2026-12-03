import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ApiErrorSchema, PagedListResponseWithTimeSchema, SearchRequestSchema } from '../components'

export const searchHandler = new Hono().post(
  '/search',
  describeRoute({
    description:
      'Using search API you can search vRealize Network Insight entities by specifying entity type and filter expression.\nA filter expression is a predicate expression (similar to SQL where clause) used to define the search criteria.\nPlease refer to API Guide on details of how to construct filter expression. A successful search request will return a\nlist of entity ids that matches the search criteria.',
    operationId: 'searchEntities',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PagedListResponseWithTimeSchema)),
          },
        },
        description: 'Success',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorSchema)) },
        },
        description: 'Bad Request',
      },
      '401': { description: 'Unauthorized' },
      '500': { description: 'Internal Error' },
    },
    security: [{ ApiKeyAuth: [] }],
    summary: 'Search entities',
    tags: ['Search'],
  }),
  validator('json', Schema.toStandardSchemaV1(SearchRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
