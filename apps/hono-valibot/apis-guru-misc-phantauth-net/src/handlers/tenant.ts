import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const tenantHandler = new Hono().get(
  '/tenant/:tenantname',
  sValidator('param', v.object({ tenantname: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
