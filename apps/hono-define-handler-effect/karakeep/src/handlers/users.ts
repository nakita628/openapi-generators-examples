import { Hono } from 'hono'
import { getUsersMeHandler, getUsersMeStatsHandler } from '../routes'

export const usersHandler = new Hono()
  .get(
    '/users/me',
    getUsersMeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/me/stats',
    getUsersMeStatsHandler(async (c) => { throw new Error('Not implemented') }),
  )
