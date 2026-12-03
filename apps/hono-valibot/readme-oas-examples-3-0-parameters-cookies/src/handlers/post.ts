import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const postHandler = new Hono().post(
  '/post',
  sValidator('cookie', v.partial(v.object({ foo: v.string(), bar: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
