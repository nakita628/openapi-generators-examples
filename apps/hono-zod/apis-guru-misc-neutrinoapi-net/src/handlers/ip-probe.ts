import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const ipProbeHandler = new Hono().get(
  '/ip-probe',
  sValidator('query', z.object({ ip: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
