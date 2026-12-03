import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ProductResponseSchema } from '../components'

export const publicHandler = new Hono().get(
  '/public/openai/v0/products',
  describeRoute({
    deprecated: false,
    operationId: 'productsUsingGET',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(ProductResponseSchema) } },
        description: 'Products found',
      },
      '503': { description: 'one or more services are unavailable' },
    },
    summary: 'API for fetching Klarna product information',
    tags: ['open-ai-product-endpoint'],
  }),
  validator(
    'query',
    type({
      q: 'string',
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'budget?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
