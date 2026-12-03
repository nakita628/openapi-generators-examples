import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const swissHandler = new Hono().get(
  '/swiss/:id.trf',
  sValidator('param', v.object({ id: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
