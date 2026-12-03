import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const remotefollowHandler = new Hono().post(
  '/remotefollow',
  sValidator('json', type({ 'account?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
