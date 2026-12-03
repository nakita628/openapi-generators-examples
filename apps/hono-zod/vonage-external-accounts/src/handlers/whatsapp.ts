import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const whatsappHandler = new Hono().get(
  '/whatsapp/:external_id',
  sValidator('param', z.object({ external_id: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
