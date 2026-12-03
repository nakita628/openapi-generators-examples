import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const whatsappHandler = new Hono().get(
  '/whatsapp/:external_id',
  tbValidator('param', Type.Object({ external_id: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
