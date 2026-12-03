import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { EnableServiceRequestSchema } from '../components'

export const enableserviceHandler = new Hono().post(
  '/enableservice',
  sValidator('json', EnableServiceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
