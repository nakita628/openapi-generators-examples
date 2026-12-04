import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const connectionsHandler = new Hono()
  .get('/connections', (c) => { throw new Error('Not implemented') })
  .delete(
    '/connections/:connectionID',
    tbValidator('param', Type.Object({ connectionID: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
