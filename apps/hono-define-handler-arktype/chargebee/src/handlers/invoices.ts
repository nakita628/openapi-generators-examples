import { Hono } from 'hono'
import {
  postInvoicesInvoiceIdDeleteLineItemsHandler,
  postInvoicesInvoiceIdRemoveCreditNoteHandler,
  postInvoicesInvoiceIdRemovePaymentHandler,
  postInvoicesInvoiceIdStopDunningHandler,
  postInvoicesInvoiceIdApplyPaymentsHandler,
  postInvoicesInvoiceIdApplyPaymentScheduleSchemeHandler,
  postInvoicesInvoiceIdVoidHandler,
  postInvoicesInvoiceIdAddChargeHandler,
  postInvoicesInvoiceIdSendEinvoiceHandler,
  getInvoicesInvoiceIdPaymentSchedulesHandler,
  postInvoicesInvoiceIdWriteOffHandler,
  postInvoicesInvoiceIdAddChargeItemHandler,
  postInvoicesInvoiceIdPauseDunningHandler,
  getInvoicesHandler,
  postInvoicesInvoiceIdVoidBeforeCaptureHandler,
  postInvoicesInvoiceIdCloseHandler,
  postInvoicesInvoiceIdApplyCreditsHandler,
  postInvoicesInvoiceIdSendEmailHandler,
  getInvoicesInvoiceIdHandler,
  postInvoicesCreateForChargeItemsAndChargesHandler,
  postInvoicesInvoiceIdUpdateDetailsHandler,
  postInvoicesInvoiceIdRecordPaymentHandler,
  postInvoicesInvoiceIdDeleteHandler,
  postInvoicesImportInvoiceHandler,
  postInvoicesInvoiceIdResumeDunningHandler,
  postInvoicesInvoiceIdRecordTaxWithheldHandler,
  postInvoicesInvoiceIdResendEinvoiceHandler,
  postInvoicesInvoiceIdRemoveTaxWithheldHandler,
  getInvoicesPaymentReferenceNumbersHandler,
  postInvoicesInvoiceIdRemovePaymentScheduleSchemeHandler,
  postInvoicesInvoiceIdCollectPaymentHandler,
  postInvoicesInvoiceIdSyncUsagesHandler,
  postInvoicesInvoiceIdRefundHandler,
  postInvoicesInvoiceIdRecordRefundHandler,
  postInvoicesInvoiceIdPdfHandler,
  getInvoicesInvoiceIdDownloadEinvoiceHandler,
  getInvoicesInvoiceIdPaymentsHandler,
  getInvoicesInvoiceIdPaymentVouchersHandler,
} from '../routes'

export const invoicesHandler = new Hono()
  .post(
    '/invoices/:invoice-id/delete_line_items',
    postInvoicesInvoiceIdDeleteLineItemsHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invoices/:invoice-id/remove_credit_note',
    postInvoicesInvoiceIdRemoveCreditNoteHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invoices/:invoice-id/remove_payment',
    postInvoicesInvoiceIdRemovePaymentHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invoices/:invoice-id/stop_dunning',
    postInvoicesInvoiceIdStopDunningHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invoices/:invoice-id/apply_payments',
    postInvoicesInvoiceIdApplyPaymentsHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invoices/:invoice-id/apply_payment_schedule_scheme',
    postInvoicesInvoiceIdApplyPaymentScheduleSchemeHandler(
      async (c, { param, header, form }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/invoices/:invoice-id/void',
    postInvoicesInvoiceIdVoidHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invoices/:invoice-id/add_charge',
    postInvoicesInvoiceIdAddChargeHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invoices/:invoice-id/send_einvoice',
    postInvoicesInvoiceIdSendEinvoiceHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/invoices/:invoice-id/payment_schedules',
    getInvoicesInvoiceIdPaymentSchedulesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invoices/:invoice-id/write_off',
    postInvoicesInvoiceIdWriteOffHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invoices/:invoice-id/add_charge_item',
    postInvoicesInvoiceIdAddChargeItemHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invoices/:invoice-id/pause_dunning',
    postInvoicesInvoiceIdPauseDunningHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/invoices',
    getInvoicesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invoices/:invoice-id/void_before_capture',
    postInvoicesInvoiceIdVoidBeforeCaptureHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invoices/:invoice-id/close',
    postInvoicesInvoiceIdCloseHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invoices/:invoice-id/apply_credits',
    postInvoicesInvoiceIdApplyCreditsHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invoices/:invoice-id/send_email',
    postInvoicesInvoiceIdSendEmailHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/invoices/:invoice-id',
    getInvoicesInvoiceIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invoices/create_for_charge_items_and_charges',
    postInvoicesCreateForChargeItemsAndChargesHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invoices/:invoice-id/update_details',
    postInvoicesInvoiceIdUpdateDetailsHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invoices/:invoice-id/record_payment',
    postInvoicesInvoiceIdRecordPaymentHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invoices/:invoice-id/delete',
    postInvoicesInvoiceIdDeleteHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invoices/import_invoice',
    postInvoicesImportInvoiceHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invoices/:invoice-id/resume_dunning',
    postInvoicesInvoiceIdResumeDunningHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invoices/:invoice-id/record_tax_withheld',
    postInvoicesInvoiceIdRecordTaxWithheldHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invoices/:invoice-id/resend_einvoice',
    postInvoicesInvoiceIdResendEinvoiceHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invoices/:invoice-id/remove_tax_withheld',
    postInvoicesInvoiceIdRemoveTaxWithheldHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/invoices/payment_reference_numbers',
    getInvoicesPaymentReferenceNumbersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invoices/:invoice-id/remove_payment_schedule_scheme',
    postInvoicesInvoiceIdRemovePaymentScheduleSchemeHandler(
      async (c, { param, header, form }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/invoices/:invoice-id/collect_payment',
    postInvoicesInvoiceIdCollectPaymentHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invoices/:invoice-id/sync_usages',
    postInvoicesInvoiceIdSyncUsagesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invoices/:invoice-id/refund',
    postInvoicesInvoiceIdRefundHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invoices/:invoice-id/record_refund',
    postInvoicesInvoiceIdRecordRefundHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/invoices/:invoice-id/pdf',
    postInvoicesInvoiceIdPdfHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/invoices/:invoice-id/download_einvoice',
    getInvoicesInvoiceIdDownloadEinvoiceHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/invoices/:invoice-id/payments',
    getInvoicesInvoiceIdPaymentsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/invoices/:invoice-id/payment_vouchers',
    getInvoicesInvoiceIdPaymentVouchersHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
