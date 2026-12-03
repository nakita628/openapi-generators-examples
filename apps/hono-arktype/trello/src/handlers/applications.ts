import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const applicationsHandler = new Hono().get(
  '/applications/:key/compliance',
  sValidator('param', type({ key: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
