import { Hono } from 'hono'
import {
  postCreditNotesCreditNoteIdRecordRefundHandler,
  postCreditNotesImportCreditNoteHandler,
  postCreditNotesCreditNoteIdDeleteHandler,
  postCreditNotesCreditNoteIdPdfHandler,
  postCreditNotesCreditNoteIdSendEinvoiceHandler,
  postCreditNotesCreditNoteIdVoidHandler,
  postCreditNotesCreditNoteIdRefundHandler,
  getCreditNotesHandler,
  postCreditNotesHandler,
  postCreditNotesCreditNoteIdUpdateHandler,
  getCreditNotesCreditNoteIdDownloadEinvoiceHandler,
  postCreditNotesCreditNoteIdResendEinvoiceHandler,
  postCreditNotesCreditNoteIdRemoveTaxWithheldRefundHandler,
  getCreditNotesCreditNoteIdHandler,
  postCreditNotesCreditNoteIdSendEmailHandler,
} from '../routes'

export const creditNotesHandler = new Hono()
  .post(
    '/credit_notes/:credit-note-id/record_refund',
    postCreditNotesCreditNoteIdRecordRefundHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/credit_notes/import_credit_note',
    postCreditNotesImportCreditNoteHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/credit_notes/:credit-note-id/delete',
    postCreditNotesCreditNoteIdDeleteHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/credit_notes/:credit-note-id/pdf',
    postCreditNotesCreditNoteIdPdfHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/credit_notes/:credit-note-id/send_einvoice',
    postCreditNotesCreditNoteIdSendEinvoiceHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/credit_notes/:credit-note-id/void',
    postCreditNotesCreditNoteIdVoidHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/credit_notes/:credit-note-id/refund',
    postCreditNotesCreditNoteIdRefundHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/credit_notes',
    getCreditNotesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/credit_notes',
    postCreditNotesHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/credit_notes/:credit-note-id/update',
    postCreditNotesCreditNoteIdUpdateHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/credit_notes/:credit-note-id/download_einvoice',
    getCreditNotesCreditNoteIdDownloadEinvoiceHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/credit_notes/:credit-note-id/resend_einvoice',
    postCreditNotesCreditNoteIdResendEinvoiceHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/credit_notes/:credit-note-id/remove_tax_withheld_refund',
    postCreditNotesCreditNoteIdRemoveTaxWithheldRefundHandler(
      async (c, { param, header, form }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/credit_notes/:credit-note-id',
    getCreditNotesCreditNoteIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/credit_notes/:credit-note-id/send_email',
    postCreditNotesCreditNoteIdSendEmailHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
