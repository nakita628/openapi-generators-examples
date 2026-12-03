import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const openaiHandler = new Hono()
  .get('/openai/details', sValidator('query', v.object({ ids: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/openai/search',
    sValidator(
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
