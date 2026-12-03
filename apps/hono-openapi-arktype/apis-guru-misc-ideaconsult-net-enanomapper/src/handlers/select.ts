import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { SolrResponseSchema } from '../components'

export const selectHandler = new Hono()
  .get(
    '/select',
    describeRoute({
      description:
        'GET is simpler to use, but imposes restrictions on the complexity and the lenght of the parameters.',
      operationId: 'solrquery_get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SolrResponseSchema) },
            'application/xml': { schema: resolver(SolrResponseSchema) },
          },
          description: 'Query performed successfully',
        },
        '400': { description: 'BAD_REQUEST' },
        '401': { description: 'UNAUTHORIZED' },
        '403': { description: 'FORBIDDEN' },
        '404': { description: 'NOT_FOUND' },
        '409': { description: 'CONFLICT' },
        '415': { description: 'UNSUPPORTED_MEDIA_TYPE' },
        '500': { description: 'SERVER_ERROR' },
        '503': { description: 'SERVICE_UNAVAILABLE' },
        '510': { description: 'INVALID_STATE          ' },
      },
      summary: 'Apache Solr powered search',
      tags: ['Search'],
    }),
    validator(
      'query',
      type({
        'q?': 'string',
        'fq?': 'string',
        'fl?': 'string',
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'rows?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'wt?': "'json' | 'xml' | 'csv'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/select',
    describeRoute({
      description:
        'POST is more complex to use, but also allows for much for complex and lengthy queries.',
      operationId: 'solrquery_post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SolrResponseSchema) },
            'application/xml': { schema: resolver(SolrResponseSchema) },
          },
          description: 'Query performed successfully',
        },
        '400': { description: 'BAD_REQUEST' },
        '401': { description: 'UNAUTHORIZED' },
        '403': { description: 'FORBIDDEN' },
        '404': { description: 'NOT_FOUND' },
        '409': { description: 'CONFLICT' },
        '415': { description: 'UNSUPPORTED_MEDIA_TYPE' },
        '500': { description: 'SERVER_ERROR' },
        '503': { description: 'SERVICE_UNAVAILABLE' },
        '510': { description: 'INVALID_STATE' },
      },
      summary: 'Apache Solr powered search',
      tags: ['Search'],
    }),
    validator('query', type({ 'wt?': "'json' | 'xml'" })),
    validator(
      'json',
      type({
        'facet?': type({}),
        'params?': type({ 'fl?': 'string[]', 'rows?': 'number.integer' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
