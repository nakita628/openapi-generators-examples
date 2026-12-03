import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const concurrencyGroupsHandler = new Hono()
  .get('/concurrency_groups/list', (c) => { throw new Error('Not implemented') })
  .delete(
    '/concurrency_groups/prune/:concurrency_id',
    tbValidator('param', Type.Object({ concurrency_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/concurrency_groups/:id/key',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/concurrency_groups/:id/key_status',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
