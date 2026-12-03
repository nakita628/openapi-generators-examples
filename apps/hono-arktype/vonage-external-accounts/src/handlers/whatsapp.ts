import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const whatsappHandler = new Hono().get(
  '/whatsapp/:external_id',
  sValidator('param', type({ external_id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
