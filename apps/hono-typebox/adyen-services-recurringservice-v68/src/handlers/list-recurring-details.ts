import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { RecurringDetailsRequestSchema } from '../components'

export const listRecurringDetailsHandler = new Hono().post(
  '/listRecurringDetails',
  tbValidator('json', RecurringDetailsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
