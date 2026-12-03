import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { SearchResponseSchema } from '../components'

export const openaiHandler = new Hono()
  .get(
    '/openai/details',
    describeRoute({
      operationId: 'details',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SearchResponseSchema) } },
          description: 'OK',
        },
        '503': { description: 'Service Unavailable' },
      },
      summary: 'Return more details about a list of products.',
    }),
    validator('query', v.object({ ids: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/openai/search',
    describeRoute({
      operationId: 'search',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SearchResponseSchema) } },
          description: 'OK',
        },
        '503': { description: 'Service Unavailable' },
      },
      summary: 'Search for products',
    }),
    validator(
      'query',
      v.partial(
        v.object({
          query: v.string(),
          price_min: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          price_max: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          similar_to_id: v.string(),
          num_results: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
