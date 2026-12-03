import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const idHandler = new Hono().get(
  '/:id/name',
  sValidator('param', v.object({ id: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
