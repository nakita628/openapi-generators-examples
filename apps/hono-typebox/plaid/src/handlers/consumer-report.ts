import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ConsumerReportPDFGetRequestSchema } from '../components'

export const consumerReportHandler = new Hono().post(
  '/consumer_report/pdf/get',
  tbValidator('json', ConsumerReportPDFGetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
