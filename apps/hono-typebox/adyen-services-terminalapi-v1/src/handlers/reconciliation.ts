import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ReconciliationRequestSchema } from '../components'

export const reconciliationHandler = new Hono().post(
  '/reconciliation',
  tbValidator('json', ReconciliationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
