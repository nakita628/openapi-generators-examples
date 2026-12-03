import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const viewsPublishHandler = new Hono().get(
  '/views.publish',
  sValidator('query', type({ user_id: 'string', view: 'string', 'hash?': 'string' })),
  sValidator('header', type({ token: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
