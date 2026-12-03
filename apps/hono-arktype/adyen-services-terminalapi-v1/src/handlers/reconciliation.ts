import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { ReconciliationRequestSchema } from '../components'

export const reconciliationHandler = new Hono().post(
  '/reconciliation',
  sValidator('json', ReconciliationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
