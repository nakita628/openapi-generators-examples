import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const accountIdHandler = new Hono().get(
  '/:account_id/builds/status',
  sValidator('param', v.object({ account_id: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
