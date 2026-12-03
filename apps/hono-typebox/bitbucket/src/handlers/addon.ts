import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const addonHandler = new Hono()
  .put('/addon', (c) => { throw new Error('Not implemented') })
  .delete('/addon', (c) => { throw new Error('Not implemented') })
  .get(
    '/addon/:addon_key/client-key',
    tbValidator('param', Type.Object({ addon_key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
