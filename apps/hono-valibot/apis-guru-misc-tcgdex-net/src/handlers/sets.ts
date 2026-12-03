import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const setsHandler = new Hono()
  .get('/sets', (c) => { throw new Error('Not implemented') })
  .get('/sets/:set', sValidator('param', v.object({ set: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/sets/:set/:cardLocalId',
    sValidator('param', v.object({ set: v.string(), cardLocalId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
