import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const viewsUpdateHandler = new Hono().get(
  '/views.update',
  sValidator(
    'query',
    v.partial(
      v.object({
        view_id: v.string(),
        external_id: v.string(),
        view: v.string(),
        hash: v.string(),
      }),
    ),
  ),
  sValidator('header', v.object({ token: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
