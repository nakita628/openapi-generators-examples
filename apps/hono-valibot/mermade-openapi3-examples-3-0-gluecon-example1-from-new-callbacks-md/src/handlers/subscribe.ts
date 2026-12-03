import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const subscribeHandler = new Hono().post(
  '/subscribe',
  sValidator('json', v.partial(v.object({ url: v.pipe(v.string(), v.url()) }))),
  (c) => { throw new Error('Not implemented') },
)
