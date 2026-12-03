import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const viberServiceMsgHandler = new Hono().get(
  '/viber_service_msg/:external_id',
  sValidator('param', v.object({ external_id: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
