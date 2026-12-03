import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const remoteHealthHandler = new Hono().get(
  '/remote_health/:remote',
  sValidator('param', v.object({ remote: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
