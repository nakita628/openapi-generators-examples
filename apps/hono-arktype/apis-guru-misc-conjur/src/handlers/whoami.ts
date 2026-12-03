import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const whoamiHandler = new Hono().get(
  '/whoami',
  sValidator('header', type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })),
  (c) => { throw new Error('Not implemented') },
)
