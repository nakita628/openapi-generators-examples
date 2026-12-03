import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const catalogHandler = new Hono().get(
  '/catalog/pvt/skusellers/:skuId',
  sValidator('param', v.object({ skuId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) })),
  sValidator(
    'header',
    v.object({
      'content-type': v.optional(v.string(), 'application/json'),
      accept: v.optional(v.string(), 'application/json'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
