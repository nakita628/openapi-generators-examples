import { Hono } from 'hono'
import {
  getBankTransfersHandler,
  putBankTransfersHandler,
  postBankTransfersHandler,
  getBankTransfersBankTransferIDHandler,
  postBankTransfersBankTransferIDHandler,
  getBankTransfersBankTransferIDAttachmentsHandler,
  getBankTransfersBankTransferIDAttachmentsAttachmentIDHandler,
  getBankTransfersBankTransferIDAttachmentsFileNameHandler,
  putBankTransfersBankTransferIDAttachmentsFileNameHandler,
  postBankTransfersBankTransferIDAttachmentsFileNameHandler,
  getBankTransfersBankTransferIDHistoryHandler,
  putBankTransfersBankTransferIDHistoryHandler,
} from '../routes'

export const bankTransfersHandler = new Hono()
  .get(
    '/BankTransfers',
    getBankTransfersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/BankTransfers',
    putBankTransfersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/BankTransfers',
    postBankTransfersHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/BankTransfers/:BankTransferID',
    getBankTransfersBankTransferIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/BankTransfers/:BankTransferID',
    postBankTransfersBankTransferIDHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/BankTransfers/:BankTransferID/Attachments',
    getBankTransfersBankTransferIDAttachmentsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/BankTransfers/:BankTransferID/Attachments/:AttachmentID',
    getBankTransfersBankTransferIDAttachmentsAttachmentIDHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/BankTransfers/:BankTransferID/Attachments/:FileName',
    getBankTransfersBankTransferIDAttachmentsFileNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/BankTransfers/:BankTransferID/Attachments/:FileName',
    putBankTransfersBankTransferIDAttachmentsFileNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/BankTransfers/:BankTransferID/Attachments/:FileName',
    postBankTransfersBankTransferIDAttachmentsFileNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/BankTransfers/:BankTransferID/History',
    getBankTransfersBankTransferIDHistoryHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/BankTransfers/:BankTransferID/History',
    putBankTransfersBankTransferIDHistoryHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
