import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const botsInfoHandler = new Hono().get(
  '/bots.info',
  sValidator('query', z.object({ token: z.string(), bot: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
