import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const teamInfoHandler = new Hono().get(
  '/team.info',
  sValidator('query', z.object({ token: z.string(), team: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
