import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const hiddenBasicAuthHandler = new Hono().get(
  '/hidden-basic-auth/:user/:passwd',
  sValidator('param', v.object({ user: v.string(), passwd: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
