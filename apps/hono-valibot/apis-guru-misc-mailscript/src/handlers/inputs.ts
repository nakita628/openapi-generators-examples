import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const inputsHandler = new Hono().get(
  '/inputs',
  sValidator('query', v.partial(v.object({ name: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
