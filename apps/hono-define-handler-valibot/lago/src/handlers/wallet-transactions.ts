import { Hono } from 'hono'
import {
  postWalletTransactionsHandler,
  getWalletTransactionsLagoIdHandler,
  postWalletTransactionsLagoIdPaymentUrlHandler,
  getWalletTransactionsLagoIdConsumptionsHandler,
  getWalletTransactionsLagoIdFundingsHandler,
} from '../routes'

export const walletTransactionsHandler = new Hono()
  .post(
    '/wallet_transactions',
    postWalletTransactionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wallet_transactions/:lago_id',
    getWalletTransactionsLagoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wallet_transactions/:lago_id/payment_url',
    postWalletTransactionsLagoIdPaymentUrlHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wallet_transactions/:lago_id/consumptions',
    getWalletTransactionsLagoIdConsumptionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wallet_transactions/:lago_id/fundings',
    getWalletTransactionsLagoIdFundingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
