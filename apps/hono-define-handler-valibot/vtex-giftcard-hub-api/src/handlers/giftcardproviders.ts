import { Hono } from 'hono'
import {
  getGiftcardprovidersHandler,
  putGiftcardprovidersGiftCardProviderIDHandler,
  deleteGiftcardprovidersGiftCardProviderIDHandler,
  postGiftcardprovidersGiftCardProviderIDGiftcardsHandler,
  postGiftcardprovidersGiftCardProviderIDGiftcardsSearchHandler,
  getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDHandler,
  getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsHandler,
  postGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsHandler,
  getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellationsHandler,
  postGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellationsHandler,
  getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlementsHandler,
  postGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlementsHandler,
  getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDHandler,
  getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDAuthorizationHandler,
  getGiftcardprovidersGiftCardProviderIdHandler,
} from '../routes'

export const giftcardprovidersHandler = new Hono()
  .get(
    '/giftcardproviders',
    getGiftcardprovidersHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/giftcardproviders/:giftCardProviderID',
    putGiftcardprovidersGiftCardProviderIDHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/giftcardproviders/:giftCardProviderID',
    deleteGiftcardprovidersGiftCardProviderIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/giftcardproviders/:giftCardProviderID/giftcards',
    postGiftcardprovidersGiftCardProviderIDGiftcardsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/giftcardproviders/:giftCardProviderID/giftcards/_search',
    postGiftcardprovidersGiftCardProviderIDGiftcardsSearchHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID',
    getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions',
    getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions',
    postGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions/:tId/cancellations',
    getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellationsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions/:tId/cancellations',
    postGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellationsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions/:tId/settlements',
    getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlementsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions/:tId/settlements',
    postGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlementsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions/:transactionID',
    getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions/:transactionID/authorization',
    getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDAuthorizationHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/giftcardproviders/:giftCardProviderId',
    getGiftcardprovidersGiftCardProviderIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
