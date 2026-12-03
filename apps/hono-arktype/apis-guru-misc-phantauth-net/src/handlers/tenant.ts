import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const tenantHandler = new Hono().get(
  '/tenant/:tenantname',
  sValidator('param', type({ tenantname: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
