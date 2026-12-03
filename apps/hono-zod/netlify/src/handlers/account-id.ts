import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const accountIdHandler = new Hono().get(
  '/:account_id/builds/status',
  sValidator('param', z.object({ account_id: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
