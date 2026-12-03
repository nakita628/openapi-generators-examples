import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const devicesHandler = new Hono().get(
  '/devices',
  sValidator('query', z.object({ os: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
