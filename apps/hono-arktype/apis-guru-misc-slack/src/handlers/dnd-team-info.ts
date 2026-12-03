import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const dndTeamInfoHandler = new Hono().get(
  '/dnd.teamInfo',
  sValidator('query', type({ 'token?': 'string', 'users?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
