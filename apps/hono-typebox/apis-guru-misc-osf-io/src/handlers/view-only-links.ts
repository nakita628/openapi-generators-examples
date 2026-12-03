import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const viewOnlyLinksHandler = new Hono()
  .get(
    '/view_only_links/:link_id/',
    tbValidator('param', Type.Object({ link_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/view_only_links/:link_id/nodes/',
    tbValidator('param', Type.Object({ link_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
