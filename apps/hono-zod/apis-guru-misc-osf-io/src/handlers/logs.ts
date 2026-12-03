import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const logsHandler = new Hono().get(
  '/logs/:log_id/',
  sValidator('param', z.object({ log_id: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
