import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const cspsHandler = new Hono()
  .get('/csps', (c) => { throw new Error('Not implemented') })
  .get('/csps/categories', (c) => { throw new Error('Not implemented') })
  .get(
    '/csps/find',
    sValidator('query', v.partial(v.object({ id: v.string(), slug: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/csps/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
