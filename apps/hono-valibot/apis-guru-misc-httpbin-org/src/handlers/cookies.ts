import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const cookiesHandler = new Hono()
  .get('/cookies', (c) => { throw new Error('Not implemented') })
  .get(
    '/cookies/delete',
    sValidator('query', v.partial(v.object({ freeform: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cookies/set',
    sValidator('query', v.partial(v.object({ freeform: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cookies/set/:name/:value',
    sValidator('param', v.object({ name: v.string(), value: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
