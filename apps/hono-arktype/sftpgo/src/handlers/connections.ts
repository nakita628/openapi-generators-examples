import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const connectionsHandler = new Hono()
  .get('/connections', (c) => { throw new Error('Not implemented') })
  .delete(
    '/connections/:connectionID',
    sValidator('param', type({ connectionID: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
