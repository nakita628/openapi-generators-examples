import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { SmsUniqueRequestSchema } from '../components'

export const smsHandler = new Hono().post(
  '/sms',
  tbValidator('json', SmsUniqueRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
