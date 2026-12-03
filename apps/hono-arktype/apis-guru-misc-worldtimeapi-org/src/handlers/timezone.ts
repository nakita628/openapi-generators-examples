import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const timezoneHandler = new Hono()
  .get('/timezone', (c) => { throw new Error('Not implemented') })
  .get('/timezone/:area', sValidator('param', type({ area: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/timezone/:area.txt', sValidator('param', type({ area: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/timezone/:area/:location',
    sValidator('param', type({ area: 'string', location: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/timezone/:area/:location.txt',
    sValidator('param', type({ area: 'string', location: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/timezone/:area/:location/:region',
    sValidator('param', type({ area: 'string', location: 'string', region: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/timezone/:area/:location/:region.txt',
    sValidator('param', type({ area: 'string', location: 'string', region: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
