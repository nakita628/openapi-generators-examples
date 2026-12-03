import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const scriptsUHandler = new Hono().get(
  '/scripts_u/tokened_raw/:workspace/:token/:path',
  sValidator('param', z.object({ workspace: z.string(), token: z.string(), path: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
