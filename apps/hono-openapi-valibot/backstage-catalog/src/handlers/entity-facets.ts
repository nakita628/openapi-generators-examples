import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        facet: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        filter: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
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
      v.object({ facets: v.array(v.string()), query: v.optional(JsonObjectSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
