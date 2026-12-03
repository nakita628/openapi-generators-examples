import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { RefundRequestSchema } from '../components'

export const refundHandler = new Hono().post(
  '/refund',
  sValidator('json', Schema.toStandardSchemaV1(RefundRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
