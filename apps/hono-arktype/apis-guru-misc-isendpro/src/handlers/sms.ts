import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { SmsUniqueRequestSchema } from '../components'

export const smsHandler = new Hono().post(
  '/sms',
  sValidator('json', SmsUniqueRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
