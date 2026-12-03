import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('query', type({ ids: 'string' })),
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
      type({
        'query?': 'string',
        'price_min?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'price_max?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'similar_to_id?': 'string',
        'num_results?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
