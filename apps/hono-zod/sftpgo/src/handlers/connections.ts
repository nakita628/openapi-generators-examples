import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const connectionsHandler = new Hono()
  .get('/connections', (c) => { throw new Error('Not implemented') })
  .delete(
    '/connections/:connectionID',
    sValidator('param', z.object({ connectionID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
