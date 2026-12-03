import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('query', z.object({ ids: z.string() })),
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
      z.object({
        query: z.string().exactOptional(),
        price_min: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        price_max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        similar_to_id: z.string().exactOptional(),
        num_results: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
