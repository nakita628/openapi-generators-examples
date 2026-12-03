import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const inviteHandler = new Hono().post(
  '/invite',
  sValidator('json', v.object({ email: v.string(), data: v.optional(v.object({})) })),
  (c) => { throw new Error('Not implemented') },
)
