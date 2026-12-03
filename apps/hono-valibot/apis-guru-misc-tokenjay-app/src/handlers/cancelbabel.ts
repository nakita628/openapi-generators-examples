import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const cancelbabelHandler = new Hono().get(
  '/cancelbabel/:boxId',
  sValidator('param', v.object({ boxId: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
