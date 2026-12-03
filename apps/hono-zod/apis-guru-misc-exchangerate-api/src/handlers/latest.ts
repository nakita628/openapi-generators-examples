import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const latestHandler = new Hono().get(
  '/latest/:base_currency',
  sValidator('param', z.object({ base_currency: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
