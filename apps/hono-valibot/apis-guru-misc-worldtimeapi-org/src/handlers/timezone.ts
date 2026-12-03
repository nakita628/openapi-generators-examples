import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const timezoneHandler = new Hono()
  .get('/timezone', (c) => { throw new Error('Not implemented') })
  .get('/timezone/:area', sValidator('param', v.object({ area: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/timezone/:area.txt', sValidator('param', v.object({ area: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/timezone/:area/:location',
    sValidator('param', v.object({ area: v.string(), location: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/timezone/:area/:location.txt',
    sValidator('param', v.object({ area: v.string(), location: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/timezone/:area/:location/:region',
    sValidator('param', v.object({ area: v.string(), location: v.string(), region: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/timezone/:area/:location/:region.txt',
    sValidator('param', v.object({ area: v.string(), location: v.string(), region: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
