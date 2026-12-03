import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ConnectionModelPostSchema } from '../components'

export const connectionsHandler = new Hono()
  .get(
    '/connections',
    sValidator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/connections',
    sValidator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    sValidator('json', ConnectionModelPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connections/:connection_id',
    sValidator('param', v.object({ connection_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/connections/:connection_id',
    sValidator('param', v.object({ connection_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/connections/:connection_id',
    sValidator('param', v.object({ connection_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    sValidator('json', ConnectionModelPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
