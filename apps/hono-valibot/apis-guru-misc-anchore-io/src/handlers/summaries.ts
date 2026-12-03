import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const summariesHandler = new Hono().get(
  '/summaries/imagetags',
  sValidator(
    'query',
    v.object({
      image_status: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['all', 'active', 'deleting'])),
        ),
        ['active'],
      ),
    }),
  ),
  sValidator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
