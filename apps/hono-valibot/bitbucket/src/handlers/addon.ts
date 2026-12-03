import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const addonHandler = new Hono()
  .put('/addon', (c) => { throw new Error('Not implemented') })
  .delete('/addon', (c) => { throw new Error('Not implemented') })
  .get(
    '/addon/:addon_key/client-key',
    sValidator('param', v.object({ addon_key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
