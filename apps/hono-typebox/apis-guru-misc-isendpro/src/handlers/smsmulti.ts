import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { SMSRequestSchema } from '../components'

export const smsmultiHandler = new Hono().post(
  '/smsmulti',
  tbValidator('json', SMSRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
