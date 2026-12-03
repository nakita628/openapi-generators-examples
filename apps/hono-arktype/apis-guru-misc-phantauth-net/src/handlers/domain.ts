import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const domainHandler = new Hono().get(
  '/domain/:domainname',
  sValidator('param', type({ domainname: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
