import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SMSRequestSchema } from '../components'

export const smsmultiHandler = new Hono().post(
  '/smsmulti',
  sValidator('json', Schema.toStandardSchemaV1(SMSRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
