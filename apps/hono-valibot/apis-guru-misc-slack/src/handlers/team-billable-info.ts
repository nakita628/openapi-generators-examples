import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const teamBillableInfoHandler = new Hono().get(
  '/team.billableInfo',
  sValidator('query', v.object({ token: v.string(), user: v.optional(v.string()) })),
  (c) => { throw new Error('Not implemented') },
)
