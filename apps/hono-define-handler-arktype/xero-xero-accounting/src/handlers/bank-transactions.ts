import { Hono } from 'hono'
import {
  getBankTransactionsHandler,
  putBankTransactionsHandler,
  postBankTransactionsHandler,
  getBankTransactionsBankTransactionIDHandler,
  postBankTransactionsBankTransactionIDHandler,
  getBankTransactionsBankTransactionIDAttachmentsHandler,
  getBankTransactionsBankTransactionIDAttachmentsAttachmentIDHandler,
  getBankTransactionsBankTransactionIDAttachmentsFileNameHandler,
  putBankTransactionsBankTransactionIDAttachmentsFileNameHandler,
  postBankTransactionsBankTransactionIDAttachmentsFileNameHandler,
  getBankTransactionsBankTransactionIDHistoryHandler,
  putBankTransactionsBankTransactionIDHistoryHandler,
} from '../routes'

export const bankTransactionsHandler = new Hono()
  .get(
    '/BankTransactions',
    getBankTransactionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/BankTransactions',
    putBankTransactionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/BankTransactions',
    postBankTransactionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/BankTransactions/:BankTransactionID',
    getBankTransactionsBankTransactionIDHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/BankTransactions/:BankTransactionID',
    postBankTransactionsBankTransactionIDHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/BankTransactions/:BankTransactionID/Attachments',
    getBankTransactionsBankTransactionIDAttachmentsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/BankTransactions/:BankTransactionID/Attachments/:AttachmentID',
    getBankTransactionsBankTransactionIDAttachmentsAttachmentIDHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/BankTransactions/:BankTransactionID/Attachments/:FileName',
    getBankTransactionsBankTransactionIDAttachmentsFileNameHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/BankTransactions/:BankTransactionID/Attachments/:FileName',
    putBankTransactionsBankTransactionIDAttachmentsFileNameHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/BankTransactions/:BankTransactionID/Attachments/:FileName',
    postBankTransactionsBankTransactionIDAttachmentsFileNameHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/BankTransactions/:BankTransactionID/History',
    getBankTransactionsBankTransactionIDHistoryHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/BankTransactions/:BankTransactionID/History',
    putBankTransactionsBankTransactionIDHistoryHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
