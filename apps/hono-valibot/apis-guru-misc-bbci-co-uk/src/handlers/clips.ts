import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const clipsHandler = new Hono().get(
  '/clips/:pid',
  sValidator(
    'param',
    v.object({
      pid: v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
    }),
  ),
  sValidator(
    'query',
    v.object({
      rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
      availability: v.optional(v.picklist(['all', 'available']), 'available'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
