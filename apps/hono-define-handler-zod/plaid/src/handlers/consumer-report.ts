import { Hono } from 'hono'
import { postConsumerReportPdfGetHandler } from '../routes'

export const consumerReportHandler = new Hono().post(
  '/consumer_report/pdf/get',
  postConsumerReportPdfGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
