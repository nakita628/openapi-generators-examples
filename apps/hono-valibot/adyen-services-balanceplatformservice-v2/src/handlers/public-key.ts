import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const publicKeyHandler = new Hono().get(
  '/publicKey',
  sValidator('query', v.partial(v.object({ purpose: v.string(), format: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
