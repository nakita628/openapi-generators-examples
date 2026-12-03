import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const appendTextHandler = new Hono()
  .get(
    '/appendText',
    sValidator('query', v.partial(v.object({ padID: v.string(), text: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appendText',
    sValidator('query', v.partial(v.object({ padID: v.string(), text: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
