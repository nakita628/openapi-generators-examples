import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ConsumerReportPDFGetRequestSchema } from '../components'

export const consumerReportHandler = new Hono().post(
  '/consumer_report/pdf/get',
  sValidator('json', Schema.toStandardSchemaV1(ConsumerReportPDFGetRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
