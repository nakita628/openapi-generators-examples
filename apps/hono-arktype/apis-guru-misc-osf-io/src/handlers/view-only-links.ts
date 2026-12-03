import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const viewOnlyLinksHandler = new Hono()
  .get('/view_only_links/:link_id/', sValidator('param', type({ link_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/view_only_links/:link_id/nodes/',
    sValidator('param', type({ link_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
