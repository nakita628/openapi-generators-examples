import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const eventsHandler = new Hono().get(
  '/events',
  sValidator(
    'query',
    v.partial(
      v.object({
        company: v.string(),
        site: v.string(),
        deal: v.string(),
        type: v.picklist(['all', 'clicks', 'contacts']),
        nexttoken: v.string(),
        queryexecutionid: v.string(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
