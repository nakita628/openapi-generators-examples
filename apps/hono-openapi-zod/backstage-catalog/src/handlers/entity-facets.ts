import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        facet: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        filter: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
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
    validator(
      'json',
      z.object({ facets: z.array(z.string()), query: JsonObjectSchema.exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
