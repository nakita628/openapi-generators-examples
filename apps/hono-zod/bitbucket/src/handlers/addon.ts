import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const addonHandler = new Hono()
  .put('/addon', (c) => { throw new Error('Not implemented') })
  .delete('/addon', (c) => { throw new Error('Not implemented') })
  .get(
    '/addon/:addon_key/client-key',
    sValidator('param', z.object({ addon_key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
