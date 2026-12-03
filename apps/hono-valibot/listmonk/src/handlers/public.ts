import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const publicHandler = new Hono()
  .get('/public/lists', (c) => { throw new Error('Not implemented') })
  .post(
    '/public/subscription',
    sValidator(
      'json',
      v.partial(v.object({ name: v.string(), email: v.string(), list_uuids: v.array(v.string()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
