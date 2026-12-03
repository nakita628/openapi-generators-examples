import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { JsonObjectSchema, EntityFacetsResponseSchema, ErrorResponseResponse } from '../components'

export const entityFacetsHandler = new Hono()
  .get(
    '/entity-facets',
    describeRoute({
      operationId: 'GetEntityFacets',
      tags: ['Entity'],
      description: 'Get all entity facets that match the given filters.',
      responses: {
        '200': {
          description: 'Ok',
          content: { 'application/json': { schema: resolver(EntityFacetsResponseSchema) } },
        },
        '400': ErrorResponseResponse,
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator(
      'query',
      type({
        facet: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/entity-facets',
    describeRoute({
      operationId: 'QueryEntityFacetsByPredicate',
      tags: ['Entity'],
      description: 'Get entity facets using predicate-based filters.',
      responses: {
        '200': {
          description: 'Ok',
          content: { 'application/json': { schema: resolver(EntityFacetsResponseSchema) } },
        },
        '400': ErrorResponseResponse,
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator('json', type({ facets: 'string[]', 'query?': JsonObjectSchema })),
    (c) => { throw new Error('Not implemented') },
  )
