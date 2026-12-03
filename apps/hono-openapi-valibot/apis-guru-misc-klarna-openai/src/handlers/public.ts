import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      q: v.string(),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      budget: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
