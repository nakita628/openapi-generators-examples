import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const timezoneHandler = new Hono()
  .get('/timezone', (c) => { throw new Error('Not implemented') })
  .get('/timezone/:area', sValidator('param', z.object({ area: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/timezone/:area.txt', sValidator('param', z.object({ area: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/timezone/:area/:location',
    sValidator('param', z.object({ area: z.string(), location: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/timezone/:area/:location.txt',
    sValidator('param', z.object({ area: z.string(), location: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/timezone/:area/:location/:region',
    sValidator('param', z.object({ area: z.string(), location: z.string(), region: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/timezone/:area/:location/:region.txt',
    sValidator('param', z.object({ area: z.string(), location: z.string(), region: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
