import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const viberServiceMsgHandler = new Hono().get(
  '/viber_service_msg/:external_id',
  sValidator('param', z.object({ external_id: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
