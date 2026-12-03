import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const cookiesHandler = new Hono()
  .get('/cookies', (c) => { throw new Error('Not implemented') })
  .get(
    '/cookies/delete',
    sValidator('query', z.object({ freeform: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cookies/set',
    sValidator('query', z.object({ freeform: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cookies/set/:name/:value',
    sValidator('param', z.object({ name: z.string(), value: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
