import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const v0Handler = new Hono().post(
  '/v0/data/:path',
  sValidator('param', z.object({ path: z.string() })),
  sValidator('query', z.object({ pretty: z.stringbool().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
