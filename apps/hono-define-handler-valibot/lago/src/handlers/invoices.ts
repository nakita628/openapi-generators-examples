import { Hono } from 'hono'
import {
  getInvoicesHandler,
  postInvoicesHandler,
  getInvoicesLagoIdHandler,
  putInvoicesLagoIdHandler,
  deleteInvoicesLagoIdHandler,
  postInvoicesLagoIdDownloadHandler,
  postInvoicesLagoIdDownloadXmlHandler,
  putInvoicesLagoIdFinalizeHandler,
  postInvoicesLagoIdLoseDisputeHandler,
  putInvoicesLagoIdRefreshHandler,
  postInvoicesLagoIdRetryHandler,
  postInvoicesLagoIdPaymentUrlHandler,
  postInvoicesPreviewHandler,
  postInvoicesLagoIdRetryPaymentHandler,
  postInvoicesLagoIdVoidHandler,
} from '../routes'

export const invoicesHandler = new Hono()
  .get(
    '/invoices',
    getInvoicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invoices',
    postInvoicesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/invoices/:lago_id',
    getInvoicesLagoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/invoices/:lago_id',
    putInvoicesLagoIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/invoices/:lago_id',
    deleteInvoicesLagoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invoices/:lago_id/download',
    postInvoicesLagoIdDownloadHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invoices/:lago_id/download_xml',
    postInvoicesLagoIdDownloadXmlHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/invoices/:lago_id/finalize',
    putInvoicesLagoIdFinalizeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invoices/:lago_id/lose_dispute',
    postInvoicesLagoIdLoseDisputeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/invoices/:lago_id/refresh',
    putInvoicesLagoIdRefreshHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invoices/:lago_id/retry',
    postInvoicesLagoIdRetryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invoices/:lago_id/payment_url',
    postInvoicesLagoIdPaymentUrlHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invoices/preview',
    postInvoicesPreviewHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invoices/:lago_id/retry_payment',
    postInvoicesLagoIdRetryPaymentHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invoices/:lago_id/void',
    postInvoicesLagoIdVoidHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
