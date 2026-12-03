import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const teamInfoHandler = new Hono().get(
  '/team.info',
  sValidator('query', type({ token: 'string', 'team?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
