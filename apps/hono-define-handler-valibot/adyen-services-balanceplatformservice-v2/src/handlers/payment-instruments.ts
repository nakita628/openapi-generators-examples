import { Hono } from 'hono'
import {
  postPaymentInstrumentsHandler,
  postPaymentInstrumentsRevealHandler,
  getPaymentInstrumentsIdHandler,
  patchPaymentInstrumentsIdHandler,
  getPaymentInstrumentsIdNetworkTokenActivationDataHandler,
  postPaymentInstrumentsIdNetworkTokenActivationDataHandler,
  getPaymentInstrumentsIdNetworkTokensHandler,
  getPaymentInstrumentsIdRevealHandler,
  getPaymentInstrumentsIdTransactionRulesHandler,
  getPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersHandler,
  postPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersHandler,
  deletePaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersHandler,
  patchPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersHandler,
} from '../routes'

export const paymentInstrumentsHandler = new Hono()
  .post(
    '/paymentInstruments',
    postPaymentInstrumentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/paymentInstruments/reveal',
    postPaymentInstrumentsRevealHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/paymentInstruments/:id',
    getPaymentInstrumentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/paymentInstruments/:id',
    patchPaymentInstrumentsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/paymentInstruments/:id/networkTokenActivationData',
    getPaymentInstrumentsIdNetworkTokenActivationDataHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/paymentInstruments/:id/networkTokenActivationData',
    postPaymentInstrumentsIdNetworkTokenActivationDataHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/paymentInstruments/:id/networkTokens',
    getPaymentInstrumentsIdNetworkTokensHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/paymentInstruments/:id/reveal',
    getPaymentInstrumentsIdRevealHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/paymentInstruments/:id/transactionRules',
    getPaymentInstrumentsIdTransactionRulesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/paymentInstruments/:paymentInstrumentId/authorisedCardUsers',
    getPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/paymentInstruments/:paymentInstrumentId/authorisedCardUsers',
    postPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/paymentInstruments/:paymentInstrumentId/authorisedCardUsers',
    deletePaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/paymentInstruments/:paymentInstrumentId/authorisedCardUsers',
    patchPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
