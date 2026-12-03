import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const serviceVersionsHandler = new Hono().get(
  '/service_versions',
  sValidator(
    'query',
    v.object({
      visible_until: v.optional(
        v.picklist(['end-of-availability', 'end-of-life']),
        'end-of-availability',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
