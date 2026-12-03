import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const openaiHandler = new Hono()
  .get('/openai/details', sValidator('query', z.object({ ids: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/openai/search',
    sValidator(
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
