import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const maintenanceHandler = new Hono()
  .delete(
    '/maintenance/subscribers/:type',
    sValidator('param', z.object({ type: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/maintenance/analytics/:type',
    sValidator('param', z.object({ type: z.string() })),
    sValidator('form', z.object({ before_date: z.iso.date().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/maintenance/subscriptions/unconfirmed',
    sValidator('form', z.object({ before_date: z.iso.date().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
