import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const suggestHandler = new Hono().get(
  '/suggest/v1/:type',
  sValidator(
    'param',
    z.object({ type: z.enum(['entity', 'category', 'publisher', 'dataset', 'question']) }),
  ),
  sValidator(
    'query',
    z.object({
      query: z.string(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(5)
        .exactOptional(),
      variable_id: z.string().exactOptional(),
      app_token: z.string().exactOptional(),
    }),
  ),
  sValidator('header', z.object({ 'x-app-token': z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
