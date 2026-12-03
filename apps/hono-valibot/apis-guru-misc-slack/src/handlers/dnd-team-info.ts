import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const dndTeamInfoHandler = new Hono().get(
  '/dnd.teamInfo',
  sValidator('query', v.partial(v.object({ token: v.string(), users: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
