import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const concurrencyGroupsHandler = new Hono()
  .get('/concurrency_groups/list', (c) => { throw new Error('Not implemented') })
  .delete(
    '/concurrency_groups/prune/:concurrency_id',
    sValidator('param', z.object({ concurrency_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/concurrency_groups/:id/key', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/concurrency_groups/:id/key_status',
    sValidator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
