import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const userdataHandler = new Hono().post(
  '/userdata/validate',
  sValidator('query', v.partial(v.object({ userdata: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
