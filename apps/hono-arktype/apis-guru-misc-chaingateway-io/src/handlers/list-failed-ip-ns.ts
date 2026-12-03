import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const listFailedIpNsHandler = new Hono().post(
  '/listFailedIPNs',
  sValidator('header', type({ 'content-type': 'string', authorization: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
