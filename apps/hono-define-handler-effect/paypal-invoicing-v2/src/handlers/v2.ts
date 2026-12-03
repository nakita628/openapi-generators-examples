import { Hono } from 'hono'
import {
  getV2InvoicingInvoicesHandler,
  postV2InvoicingInvoicesHandler,
  postV2InvoicingInvoicesInvoiceIdSendHandler,
  postV2InvoicingInvoicesInvoiceIdRemindHandler,
  postV2InvoicingInvoicesInvoiceIdCancelHandler,
  postV2InvoicingInvoicesInvoiceIdPaymentsHandler,
  deleteV2InvoicingInvoicesInvoiceIdPaymentsTransactionIdHandler,
  postV2InvoicingInvoicesInvoiceIdRefundsHandler,
  deleteV2InvoicingInvoicesInvoiceIdRefundsTransactionIdHandler,
  postV2InvoicingInvoicesInvoiceIdGenerateQrCodeHandler,
  postV2InvoicingGenerateNextInvoiceNumberHandler,
  getV2InvoicingInvoicesInvoiceIdHandler,
  putV2InvoicingInvoicesInvoiceIdHandler,
  deleteV2InvoicingInvoicesInvoiceIdHandler,
  postV2InvoicingSearchInvoicesHandler,
  getV2InvoicingTemplatesHandler,
  postV2InvoicingTemplatesHandler,
  getV2InvoicingTemplatesTemplateIdHandler,
  putV2InvoicingTemplatesTemplateIdHandler,
  deleteV2InvoicingTemplatesTemplateIdHandler,
  getV2InvoicingAccountingSyncMerchantConnectionsHandler,
  getV2InvoicingAccountingSyncInvoicesIdConnectionsHandler,
} from '../routes'

export const v2Handler = new Hono()
  .get(
    '/v2/invoicing/invoices',
    getV2InvoicingInvoicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/invoicing/invoices',
    postV2InvoicingInvoicesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/invoicing/invoices/:invoice_id/send',
    postV2InvoicingInvoicesInvoiceIdSendHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/invoicing/invoices/:invoice_id/remind',
    postV2InvoicingInvoicesInvoiceIdRemindHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/invoicing/invoices/:invoice_id/cancel',
    postV2InvoicingInvoicesInvoiceIdCancelHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/invoicing/invoices/:invoice_id/payments',
    postV2InvoicingInvoicesInvoiceIdPaymentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/invoicing/invoices/:invoice_id/payments/:transaction_id',
    deleteV2InvoicingInvoicesInvoiceIdPaymentsTransactionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/invoicing/invoices/:invoice_id/refunds',
    postV2InvoicingInvoicesInvoiceIdRefundsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/invoicing/invoices/:invoice_id/refunds/:transaction_id',
    deleteV2InvoicingInvoicesInvoiceIdRefundsTransactionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/invoicing/invoices/:invoice_id/generate-qr-code',
    postV2InvoicingInvoicesInvoiceIdGenerateQrCodeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/invoicing/generate-next-invoice-number',
    postV2InvoicingGenerateNextInvoiceNumberHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/invoicing/invoices/:invoice_id',
    getV2InvoicingInvoicesInvoiceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/invoicing/invoices/:invoice_id',
    putV2InvoicingInvoicesInvoiceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/invoicing/invoices/:invoice_id',
    deleteV2InvoicingInvoicesInvoiceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/invoicing/search-invoices',
    postV2InvoicingSearchInvoicesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/invoicing/templates',
    getV2InvoicingTemplatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/invoicing/templates',
    postV2InvoicingTemplatesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/invoicing/templates/:template_id',
    getV2InvoicingTemplatesTemplateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/invoicing/templates/:template_id',
    putV2InvoicingTemplatesTemplateIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/invoicing/templates/:template_id',
    deleteV2InvoicingTemplatesTemplateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/invoicing/accounting-sync/merchant/connections',
    getV2InvoicingAccountingSyncMerchantConnectionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/invoicing/accounting-sync/invoices/:id/connections',
    getV2InvoicingAccountingSyncInvoicesIdConnectionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
