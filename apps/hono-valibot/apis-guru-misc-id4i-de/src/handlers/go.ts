import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const goHandler = new Hono().get(
  '/go/:guid',
  sValidator('param', v.object({ guid: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
