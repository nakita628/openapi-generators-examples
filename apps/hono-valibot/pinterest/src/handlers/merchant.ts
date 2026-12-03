import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const merchantHandler = new Hono().get(
  '/merchant/:merchant_id/status',
  sValidator('param', v.object({ merchant_id: v.pipe(v.string(), v.regex(/^\d+$/)) })),
  (c) => { throw new Error('Not implemented') },
)
