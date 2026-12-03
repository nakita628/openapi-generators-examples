import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const tagGroupsHandler = new Hono()
  .get('/tag_groups/:id.json', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/tag_groups/:id.json',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', v.partial(v.object({ name: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
