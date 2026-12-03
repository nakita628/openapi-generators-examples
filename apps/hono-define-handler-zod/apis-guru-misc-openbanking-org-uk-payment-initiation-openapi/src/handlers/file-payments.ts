import { Hono } from 'hono'
import {
  postFilePaymentsHandler,
  getFilePaymentsFilePaymentIdHandler,
  getFilePaymentsFilePaymentIdPaymentDetailsHandler,
  getFilePaymentsFilePaymentIdReportFileHandler,
} from '../routes'

export const filePaymentsHandler = new Hono()
  .post(
    '/file-payments',
    postFilePaymentsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/file-payments/:FilePaymentId',
    getFilePaymentsFilePaymentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/file-payments/:FilePaymentId/payment-details',
    getFilePaymentsFilePaymentIdPaymentDetailsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/file-payments/:FilePaymentId/report-file',
    getFilePaymentsFilePaymentIdReportFileHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
