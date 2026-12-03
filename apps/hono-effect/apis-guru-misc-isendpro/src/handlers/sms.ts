import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SmsUniqueRequestSchema } from '../components'

export const smsHandler = new Hono().post(
  '/sms',
  sValidator('json', Schema.toStandardSchemaV1(SmsUniqueRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
