import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const userBadgesHandler = new Hono().get(
  '/user-badges/:username.json',
  sValidator('param', type({ username: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
