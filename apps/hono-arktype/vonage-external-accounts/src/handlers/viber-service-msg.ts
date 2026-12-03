import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const viberServiceMsgHandler = new Hono().get(
  '/viber_service_msg/:external_id',
  sValidator('param', type({ external_id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
