import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const setsHandler = new Hono()
  .get('/sets', (c) => { throw new Error('Not implemented') })
  .get('/sets/:set', sValidator('param', z.object({ set: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/sets/:set/:cardLocalId',
    sValidator('param', z.object({ set: z.string(), cardLocalId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
