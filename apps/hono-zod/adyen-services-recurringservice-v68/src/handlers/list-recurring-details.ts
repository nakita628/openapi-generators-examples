import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { RecurringDetailsRequestSchema } from '../components'

export const listRecurringDetailsHandler = new Hono().post(
  '/listRecurringDetails',
  sValidator('json', RecurringDetailsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
