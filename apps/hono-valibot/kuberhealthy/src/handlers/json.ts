import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const jsonHandler = new Hono().get(
  '/json',
  sValidator('query', v.partial(v.object({ namespace: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
