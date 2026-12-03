import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const viberServiceMsgHandler = new Hono().get(
  '/viber_service_msg/:external_id',
  tbValidator('param', Type.Object({ external_id: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
