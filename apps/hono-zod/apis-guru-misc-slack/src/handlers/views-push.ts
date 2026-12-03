import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const viewsPushHandler = new Hono().get(
  '/views.push',
  sValidator('query', z.object({ trigger_id: z.string(), view: z.string() })),
  sValidator('header', z.object({ token: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
