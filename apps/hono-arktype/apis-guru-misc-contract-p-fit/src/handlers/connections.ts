import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ConnectionModelPostSchema } from '../components'

export const connectionsHandler = new Hono()
  .get('/connections', sValidator('header', type({ 'x-fields?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/connections',
    sValidator('header', type({ 'x-fields?': 'string' })),
    sValidator('json', ConnectionModelPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connections/:connection_id',
    sValidator('param', type({ connection_id: 'string' })),
    sValidator('header', type({ 'x-fields?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/connections/:connection_id',
    sValidator('param', type({ connection_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/connections/:connection_id',
    sValidator('param', type({ connection_id: 'string' })),
    sValidator('header', type({ 'x-fields?': 'string' })),
    sValidator('json', ConnectionModelPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
