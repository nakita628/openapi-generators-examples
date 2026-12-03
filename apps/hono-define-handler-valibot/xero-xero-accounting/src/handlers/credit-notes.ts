import { Hono } from 'hono'
import {
  getCreditNotesHandler,
  putCreditNotesHandler,
  postCreditNotesHandler,
  getCreditNotesCreditNoteIDHandler,
  postCreditNotesCreditNoteIDHandler,
  getCreditNotesCreditNoteIDAttachmentsHandler,
  getCreditNotesCreditNoteIDAttachmentsAttachmentIDHandler,
  getCreditNotesCreditNoteIDAttachmentsFileNameHandler,
  putCreditNotesCreditNoteIDAttachmentsFileNameHandler,
  postCreditNotesCreditNoteIDAttachmentsFileNameHandler,
  getCreditNotesCreditNoteIDPdfHandler,
  putCreditNotesCreditNoteIDAllocationsHandler,
  deleteCreditNotesCreditNoteIDAllocationsAllocationIDHandler,
  getCreditNotesCreditNoteIDHistoryHandler,
  putCreditNotesCreditNoteIDHistoryHandler,
} from '../routes'

export const creditNotesHandler = new Hono()
  .get(
    '/CreditNotes',
    getCreditNotesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/CreditNotes',
    putCreditNotesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/CreditNotes',
    postCreditNotesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/CreditNotes/:CreditNoteID',
    getCreditNotesCreditNoteIDHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/CreditNotes/:CreditNoteID',
    postCreditNotesCreditNoteIDHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/CreditNotes/:CreditNoteID/Attachments',
    getCreditNotesCreditNoteIDAttachmentsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/CreditNotes/:CreditNoteID/Attachments/:AttachmentID',
    getCreditNotesCreditNoteIDAttachmentsAttachmentIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/CreditNotes/:CreditNoteID/Attachments/:FileName',
    getCreditNotesCreditNoteIDAttachmentsFileNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/CreditNotes/:CreditNoteID/Attachments/:FileName',
    putCreditNotesCreditNoteIDAttachmentsFileNameHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/CreditNotes/:CreditNoteID/Attachments/:FileName',
    postCreditNotesCreditNoteIDAttachmentsFileNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/CreditNotes/:CreditNoteID/pdf',
    getCreditNotesCreditNoteIDPdfHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/CreditNotes/:CreditNoteID/Allocations',
    putCreditNotesCreditNoteIDAllocationsHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/CreditNotes/:CreditNoteID/Allocations/:AllocationID',
    deleteCreditNotesCreditNoteIDAllocationsAllocationIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/CreditNotes/:CreditNoteID/History',
    getCreditNotesCreditNoteIDHistoryHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/CreditNotes/:CreditNoteID/History',
    putCreditNotesCreditNoteIDHistoryHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
