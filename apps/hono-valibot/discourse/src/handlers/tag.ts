import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const tagHandler = new Hono().get(
  '/tag/:name.json',
  sValidator('param', v.object({ name: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
