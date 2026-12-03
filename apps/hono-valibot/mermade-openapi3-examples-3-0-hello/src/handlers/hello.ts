import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const helloHandler = new Hono().get(
  '/hello',
  sValidator('query', v.object({ name: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
