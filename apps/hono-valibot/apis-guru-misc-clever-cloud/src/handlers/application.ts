import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const applicationHandler = new Hono()
  .get(
    '/application/:appId/environment',
    sValidator('param', v.object({ appId: v.string() })),
    sValidator('query', v.partial(v.object({ token: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/application/:appId/environment',
    sValidator('param', v.object({ appId: v.string() })),
    sValidator('query', v.partial(v.object({ token: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
