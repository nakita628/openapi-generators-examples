import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SendSMSRequestSchema } from '../components'

export const sendHandler = new Hono().post(
  '/send',
  sValidator('header', v.object({ 'content-type': v.string(), accept: v.string() })),
  sValidator('json', SendSMSRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
