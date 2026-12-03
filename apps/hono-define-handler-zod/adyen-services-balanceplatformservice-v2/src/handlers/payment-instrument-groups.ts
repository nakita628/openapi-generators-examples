import { Hono } from 'hono'
import {
  postPaymentInstrumentGroupsHandler,
  getPaymentInstrumentGroupsIdHandler,
  getPaymentInstrumentGroupsIdTransactionRulesHandler,
} from '../routes'

export const paymentInstrumentGroupsHandler = new Hono()
  .post(
    '/paymentInstrumentGroups',
    postPaymentInstrumentGroupsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/paymentInstrumentGroups/:id',
    getPaymentInstrumentGroupsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/paymentInstrumentGroups/:id/transactionRules',
    getPaymentInstrumentGroupsIdTransactionRulesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
