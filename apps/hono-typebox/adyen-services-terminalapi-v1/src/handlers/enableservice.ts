import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { EnableServiceRequestSchema } from '../components'

export const enableserviceHandler = new Hono().post(
  '/enableservice',
  tbValidator('json', EnableServiceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
