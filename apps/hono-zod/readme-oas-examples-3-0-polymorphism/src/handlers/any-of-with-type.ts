import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const anyOfWithTypeHandler = new Hono().post(
  '/any-of-with-type',
  sValidator('json', z.object({ event: z.union([z.string(), z.string()]).exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
