import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const sosHandler = new Hono().get(
  '/sos/:bucket/presigned-url',
  sValidator('param', z.object({ bucket: z.string() })),
  sValidator('query', z.object({ key: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
