import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const rootHandler = new Hono().get(
  '/',
  sValidator(
    'query',
    v.object({
      hypermedia: v.optional(v.picklist(['yes', 'no']), 'yes'),
      'content-type': v.optional(
        v.picklist(['application/json', 'text/html', 'text/xml', 'application/xml']),
        'application/json',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
