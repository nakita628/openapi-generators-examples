import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { SMSRequestSchema } from '../components'

export const smsmultiHandler = new Hono().post(
  '/smsmulti',
  sValidator('json', SMSRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
