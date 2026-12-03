import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const domainHandler = new Hono().get(
  '/domain/:domainname',
  sValidator('param', v.object({ domainname: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
