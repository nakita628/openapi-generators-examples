import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const concurrencyGroupsHandler = new Hono()
  .get('/concurrency_groups/list', (c) => { throw new Error('Not implemented') })
  .delete(
    '/concurrency_groups/prune/:concurrency_id',
    sValidator('param', type({ concurrency_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/concurrency_groups/:id/key', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/concurrency_groups/:id/key_status',
    sValidator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
