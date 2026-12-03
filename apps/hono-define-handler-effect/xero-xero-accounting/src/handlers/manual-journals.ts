import { Hono } from 'hono'
import {
  getManualJournalsHandler,
  putManualJournalsHandler,
  postManualJournalsHandler,
  getManualJournalsManualJournalIDHandler,
  postManualJournalsManualJournalIDHandler,
  getManualJournalsManualJournalIDAttachmentsHandler,
  getManualJournalsManualJournalIDAttachmentsAttachmentIDHandler,
  getManualJournalsManualJournalIDAttachmentsFileNameHandler,
  putManualJournalsManualJournalIDAttachmentsFileNameHandler,
  postManualJournalsManualJournalIDAttachmentsFileNameHandler,
  getManualJournalsManualJournalIDHistoryHandler,
  putManualJournalsManualJournalIDHistoryHandler,
} from '../routes'

export const manualJournalsHandler = new Hono()
  .get(
    '/ManualJournals',
    getManualJournalsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ManualJournals',
    putManualJournalsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ManualJournals',
    postManualJournalsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ManualJournals/:ManualJournalID',
    getManualJournalsManualJournalIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ManualJournals/:ManualJournalID',
    postManualJournalsManualJournalIDHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ManualJournals/:ManualJournalID/Attachments',
    getManualJournalsManualJournalIDAttachmentsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ManualJournals/:ManualJournalID/Attachments/:AttachmentID',
    getManualJournalsManualJournalIDAttachmentsAttachmentIDHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ManualJournals/:ManualJournalID/Attachments/:FileName',
    getManualJournalsManualJournalIDAttachmentsFileNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ManualJournals/:ManualJournalID/Attachments/:FileName',
    putManualJournalsManualJournalIDAttachmentsFileNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ManualJournals/:ManualJournalID/Attachments/:FileName',
    postManualJournalsManualJournalIDAttachmentsFileNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ManualJournals/:ManualJournalID/History',
    getManualJournalsManualJournalIDHistoryHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ManualJournals/:ManualJournalID/History',
    putManualJournalsManualJournalIDHistoryHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
