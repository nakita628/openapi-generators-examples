import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const providersHandler = new Hono()
  .get('/providers', (c) => { throw new Error('Not implemented') })
  .get('/providers/:provider', sValidator('param', v.object({ provider: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/providers/:provider/templates',
    sValidator('param', v.object({ provider: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
