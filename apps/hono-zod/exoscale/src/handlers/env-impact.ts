import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const envImpactHandler = new Hono().get(
  '/env-impact/:period',
  sValidator('param', z.object({ period: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
