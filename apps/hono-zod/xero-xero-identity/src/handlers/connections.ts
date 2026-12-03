import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const connectionsHandler = new Hono()
  .get(
    '/Connections',
    sValidator('query', z.object({ authEventId: z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/Connections/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
