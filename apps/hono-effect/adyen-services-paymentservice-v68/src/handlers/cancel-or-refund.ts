import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CancelOrRefundRequestSchema } from '../components'

export const cancelOrRefundHandler = new Hono().post(
  '/cancelOrRefund',
  sValidator('json', Schema.toStandardSchemaV1(CancelOrRefundRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
