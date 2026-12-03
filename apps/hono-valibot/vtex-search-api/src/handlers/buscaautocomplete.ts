import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const buscaautocompleteHandler = new Hono().get(
  '/buscaautocomplete',
  sValidator(
    'query',
    v.object({ productNameContains: v.pipe(v.string(), v.metadata({ examples: ['jeans'] })) }),
  ),
  sValidator(
    'header',
    v.object({
      'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
