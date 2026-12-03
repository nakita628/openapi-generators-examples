import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      q: z.string(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      budget: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
