import { Hono } from 'hono'
import {
  getAccountingCustomersInvoicesHandler,
  postAccountingCustomersInvoicesHandler,
  postAccountingCustomersInvoicesDocumentsHandler,
  getAccountingCustomersInvoicesIdsHandler,
  postAccountingCustomersInvoicesSendRemindersHandler,
  getAccountingCustomersInvoicesInvoiceIdHandler,
  deleteAccountingCustomersInvoicesInvoiceIdHandler,
  getAccountingCustomersInvoicesInvoiceIdDatesHandler,
  getAccountingCustomersInvoicesInvoiceIdDocumentHandler,
  postAccountingCustomersInvoicesInvoiceIdDuplicateHandler,
  postAccountingCustomersInvoicesInvoiceIdDuplicateProFormaHandler,
  getAccountingCustomersInvoicesInvoiceIdPaymentTermsHandler,
  getAccountingCustomersInvoicesInvoiceIdPaymentsHandler,
  postAccountingCustomersInvoicesInvoiceIdPaymentsHandler,
  postAccountingCustomersInvoicesInvoiceIdSendReminderHandler,
  deleteAccountingCustomersPaymentsPaymentIdHandler,
  getAccountingProvidersInvoicesHandler,
  postAccountingProvidersInvoicesHandler,
  getAccountingProvidersInvoicesIdsHandler,
  getAccountingProvidersInvoicesInvoiceIdHandler,
  deleteAccountingProvidersInvoicesInvoiceIdHandler,
  getAccountingProvidersInvoicesInvoiceIdDocumentHandler,
  getAccountingProvidersInvoicesInvoiceIdPaymentsHandler,
  postAccountingProvidersInvoicesInvoiceIdPaymentsHandler,
  postAccountingProvidersInvoicesInvoiceIdSendHandler,
  postAccountingProvidersInvoicesInvoiceIdStatusHandler,
  deleteAccountingProvidersPaymentsPaymentIdHandler,
} from '../routes'

export const accountingHandler = new Hono()
  .get(
    '/accounting/customers/invoices',
    getAccountingCustomersInvoicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounting/customers/invoices',
    postAccountingCustomersInvoicesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounting/customers/invoices/documents',
    postAccountingCustomersInvoicesDocumentsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounting/customers/invoices/ids',
    getAccountingCustomersInvoicesIdsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounting/customers/invoices/sendReminders',
    postAccountingCustomersInvoicesSendRemindersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounting/customers/invoices/:invoiceId',
    getAccountingCustomersInvoicesInvoiceIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/accounting/customers/invoices/:invoiceId',
    deleteAccountingCustomersInvoicesInvoiceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounting/customers/invoices/:invoiceId/dates',
    getAccountingCustomersInvoicesInvoiceIdDatesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounting/customers/invoices/:invoiceId/document',
    getAccountingCustomersInvoicesInvoiceIdDocumentHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounting/customers/invoices/:invoiceId/duplicate',
    postAccountingCustomersInvoicesInvoiceIdDuplicateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounting/customers/invoices/:invoiceId/duplicate/proForma',
    postAccountingCustomersInvoicesInvoiceIdDuplicateProFormaHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounting/customers/invoices/:invoiceId/paymentTerms',
    getAccountingCustomersInvoicesInvoiceIdPaymentTermsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounting/customers/invoices/:invoiceId/payments',
    getAccountingCustomersInvoicesInvoiceIdPaymentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounting/customers/invoices/:invoiceId/payments',
    postAccountingCustomersInvoicesInvoiceIdPaymentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounting/customers/invoices/:invoiceId/sendReminder',
    postAccountingCustomersInvoicesInvoiceIdSendReminderHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/accounting/customers/payments/:paymentId',
    deleteAccountingCustomersPaymentsPaymentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounting/providers/invoices',
    getAccountingProvidersInvoicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounting/providers/invoices',
    postAccountingProvidersInvoicesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounting/providers/invoices/ids',
    getAccountingProvidersInvoicesIdsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounting/providers/invoices/:invoiceId',
    getAccountingProvidersInvoicesInvoiceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/accounting/providers/invoices/:invoiceId',
    deleteAccountingProvidersInvoicesInvoiceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounting/providers/invoices/:invoiceId/document',
    getAccountingProvidersInvoicesInvoiceIdDocumentHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounting/providers/invoices/:invoiceId/payments',
    getAccountingProvidersInvoicesInvoiceIdPaymentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounting/providers/invoices/:invoiceId/payments',
    postAccountingProvidersInvoicesInvoiceIdPaymentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounting/providers/invoices/:invoiceId/send',
    postAccountingProvidersInvoicesInvoiceIdSendHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounting/providers/invoices/:invoiceId/status',
    postAccountingProvidersInvoicesInvoiceIdStatusHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/accounting/providers/payments/:paymentId',
    deleteAccountingProvidersPaymentsPaymentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
