import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { ConsumerReportPDFGetRequestSchema } from '../components'

export const consumerReportHandler = new Hono().post(
  '/consumer_report/pdf/get',
  sValidator('json', ConsumerReportPDFGetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
