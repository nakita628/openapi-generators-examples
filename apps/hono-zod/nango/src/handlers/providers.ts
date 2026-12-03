import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const providersHandler = new Hono()
  .get('/providers', (c) => { throw new Error('Not implemented') })
  .get('/providers/:provider', sValidator('param', z.object({ provider: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/providers/:provider/templates',
    sValidator('param', z.object({ provider: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
