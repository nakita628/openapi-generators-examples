import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const rateTableHandler = new Hono().get(
  '/rate_table',
  sValidator('query', z.object({ country_code: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
