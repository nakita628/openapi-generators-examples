import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const viewOnlyLinksHandler = new Hono()
  .get(
    '/view_only_links/:link_id/',
    sValidator('param', z.object({ link_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/view_only_links/:link_id/nodes/',
    sValidator('param', z.object({ link_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
