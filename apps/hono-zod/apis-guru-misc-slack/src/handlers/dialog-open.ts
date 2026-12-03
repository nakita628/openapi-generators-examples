import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const dialogOpenHandler = new Hono().get(
  '/dialog.open',
  sValidator('query', z.object({ dialog: z.string(), trigger_id: z.string() })),
  sValidator('header', z.object({ token: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
