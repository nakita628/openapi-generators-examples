import { Hono } from 'hono'
import {
  postGiftcardsHandler,
  postGiftcardsSearchHandler,
  getGiftcardsGiftCardIDHandler,
  getGiftcardsGiftCardIDTransactionsHandler,
  postGiftcardsGiftCardIDTransactionsHandler,
  getGiftcardsGiftCardIDTransactionsTransactionIDHandler,
  getGiftcardsGiftCardIDTransactionsTransactionIDAuthorizationHandler,
  getGiftcardsGiftCardIDTransactionsTransactionIDCancellationsHandler,
  postGiftcardsGiftCardIDTransactionsTransactionIDCancellationsHandler,
  getGiftcardsGiftCardIDTransactionsTransactionIDSettlementsHandler,
  postGiftcardsGiftCardIDTransactionsTransactionIDSettlementsHandler,
} from '../routes'

export const giftcardsHandler = new Hono()
  .post(
    '/giftcards',
    postGiftcardsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/giftcards/_search',
    postGiftcardsSearchHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/giftcards/:giftCardID',
    getGiftcardsGiftCardIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/giftcards/:giftCardID/transactions',
    getGiftcardsGiftCardIDTransactionsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/giftcards/:giftCardID/transactions',
    postGiftcardsGiftCardIDTransactionsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/giftcards/:giftCardID/transactions/:transactionID',
    getGiftcardsGiftCardIDTransactionsTransactionIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/giftcards/:giftCardID/transactions/:transactionID/authorization',
    getGiftcardsGiftCardIDTransactionsTransactionIDAuthorizationHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/giftcards/:giftCardID/transactions/:transactionID/cancellations',
    getGiftcardsGiftCardIDTransactionsTransactionIDCancellationsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/giftcards/:giftCardID/transactions/:transactionID/cancellations',
    postGiftcardsGiftCardIDTransactionsTransactionIDCancellationsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/giftcards/:giftCardID/transactions/:transactionID/settlements',
    getGiftcardsGiftCardIDTransactionsTransactionIDSettlementsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/giftcards/:giftCardID/transactions/:transactionID/settlements',
    postGiftcardsGiftCardIDTransactionsTransactionIDSettlementsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
