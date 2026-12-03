import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const timezoneHandler = new Hono()
  .get('/timezone', (c) => { throw new Error('Not implemented') })
  .get('/timezone/:area', tbValidator('param', Type.Object({ area: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get('/timezone/:area.txt', tbValidator('param', Type.Object({ area: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/timezone/:area/:location',
    tbValidator('param', Type.Object({ area: Type.String(), location: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/timezone/:area/:location.txt',
    tbValidator('param', Type.Object({ area: Type.String(), location: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/timezone/:area/:location/:region',
    tbValidator(
      'param',
      Type.Object({ area: Type.String(), location: Type.String(), region: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/timezone/:area/:location/:region.txt',
    tbValidator(
      'param',
      Type.Object({ area: Type.String(), location: Type.String(), region: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
