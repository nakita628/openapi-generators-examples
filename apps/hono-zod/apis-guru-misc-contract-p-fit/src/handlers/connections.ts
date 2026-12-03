import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ConnectionModelPostSchema } from '../components'

export const connectionsHandler = new Hono()
  .get(
    '/connections',
    sValidator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/connections',
    sValidator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    sValidator('json', ConnectionModelPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connections/:connection_id',
    sValidator('param', z.object({ connection_id: z.string() })),
    sValidator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/connections/:connection_id',
    sValidator('param', z.object({ connection_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/connections/:connection_id',
    sValidator('param', z.object({ connection_id: z.string() })),
    sValidator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    sValidator('json', ConnectionModelPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
