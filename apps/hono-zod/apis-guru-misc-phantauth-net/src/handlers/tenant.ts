import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const tenantHandler = new Hono().get(
  '/tenant/:tenantname',
  sValidator('param', z.object({ tenantname: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
