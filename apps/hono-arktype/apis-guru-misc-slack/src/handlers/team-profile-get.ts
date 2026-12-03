import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const teamProfileGetHandler = new Hono().get(
  '/team.profile.get',
  sValidator('query', type({ token: 'string', 'visibility?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
