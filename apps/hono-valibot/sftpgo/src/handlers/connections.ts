import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const connectionsHandler = new Hono()
  .get('/connections', (c) => { throw new Error('Not implemented') })
  .delete(
    '/connections/:connectionID',
    sValidator('param', v.object({ connectionID: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
