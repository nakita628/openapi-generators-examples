import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const dndTeamInfoHandler = new Hono().get(
  '/dnd.teamInfo',
  sValidator(
    'query',
    z.object({ token: z.string().exactOptional(), users: z.string().exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
