import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const typesHandler = new Hono().get(
  '/types/:id',
  sValidator('param', v.object({ id: v.string() })),
  sValidator('query', v.object({ key: v.string(), token: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
