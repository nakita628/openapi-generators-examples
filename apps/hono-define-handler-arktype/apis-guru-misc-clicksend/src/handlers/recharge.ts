import { Hono } from 'hono'
import {
  getRechargeCreditCardHandler,
  putRechargeCreditCardHandler,
  getRechargePackagesCountryCountryHandler,
  putRechargePurchasePackageIdHandler,
  getRechargeTransactionsHandler,
  getRechargeTransactionsTransactionIdHandler,
} from '../routes'

export const rechargeHandler = new Hono()
  .get(
    '/recharge/credit-card',
    getRechargeCreditCardHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/recharge/credit-card',
    putRechargeCreditCardHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recharge/packages?country=:country',
    getRechargePackagesCountryCountryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/recharge/purchase/:package_id',
    putRechargePurchasePackageIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recharge/transactions',
    getRechargeTransactionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recharge/transactions/:transaction_id',
    getRechargeTransactionsTransactionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
