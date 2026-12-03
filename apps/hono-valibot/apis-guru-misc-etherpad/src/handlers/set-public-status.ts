import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const setPublicStatusHandler = new Hono()
  .get(
    '/setPublicStatus',
    sValidator('query', v.partial(v.object({ padID: v.string(), publicStatus: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setPublicStatus',
    sValidator('query', v.partial(v.object({ padID: v.string(), publicStatus: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
