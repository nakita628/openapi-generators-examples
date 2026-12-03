import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const remotefollowHandler = new Hono().post(
  '/remotefollow',
  sValidator('json', v.partial(v.object({ account: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
