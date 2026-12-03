import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const viewOnlyLinksHandler = new Hono()
  .get(
    '/view_only_links/:link_id/',
    sValidator('param', v.object({ link_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/view_only_links/:link_id/nodes/',
    sValidator('param', v.object({ link_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
