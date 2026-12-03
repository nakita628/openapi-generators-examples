import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const whatsappHandler = new Hono().get(
  '/whatsapp/:external_id',
  sValidator('param', v.object({ external_id: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
