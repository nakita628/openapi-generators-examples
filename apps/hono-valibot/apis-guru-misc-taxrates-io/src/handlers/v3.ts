import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const v3Handler = new Hono().get(
  '/v3/tax/rates',
  sValidator(
    'query',
    v.partial(
      v.object({
        domain: v.pipe(v.string(), v.metadata({ examples: ['<string>'] })),
        filter: v.pipe(v.string(), v.metadata({ examples: [''] })),
        cursor: v.pipe(v.string(), v.metadata({ examples: [''] })),
        Product_code: v.pipe(v.string(), v.metadata({ examples: ['C012'] })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
