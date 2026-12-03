import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SendSMSRequestSchema } from '../components'

export const sendHandler = new Hono().post(
  '/send',
  sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
  sValidator('json', SendSMSRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
