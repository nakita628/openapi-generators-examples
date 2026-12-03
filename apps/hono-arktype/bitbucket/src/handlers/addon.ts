import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const addonHandler = new Hono()
  .put('/addon', (c) => { throw new Error('Not implemented') })
  .delete('/addon', (c) => { throw new Error('Not implemented') })
  .get(
    '/addon/:addon_key/client-key',
    sValidator('param', type({ addon_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
