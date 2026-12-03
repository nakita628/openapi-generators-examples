import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const createPadHandler = new Hono()
  .get(
    '/createPad',
    sValidator('query', v.partial(v.object({ padID: v.string(), text: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/createPad',
    sValidator('query', v.partial(v.object({ padID: v.string(), text: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
