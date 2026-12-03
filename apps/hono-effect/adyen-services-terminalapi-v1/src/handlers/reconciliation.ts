import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ReconciliationRequestSchema } from '../components'

export const reconciliationHandler = new Hono().post(
  '/reconciliation',
  sValidator('json', Schema.toStandardSchemaV1(ReconciliationRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
