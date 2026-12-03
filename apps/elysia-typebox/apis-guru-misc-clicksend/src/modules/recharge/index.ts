import { Elysia, t } from 'elysia'
import { RechargeModel } from './model'

export const recharge = new Elysia()
  .get('/recharge/credit-card', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Account Recharge'],
      summary: 'Get Credit Card info',
      operationId: 'Get Credit Card info',
    },
  })
  .put('/recharge/credit-card', ({ body }) => { throw new Error('Not implemented') }, {
    body: RechargeModel.UpdateCreditCardInfoBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Account Recharge'],
      summary: 'Update Credit Card info',
      operationId: 'Update Credit Card info',
    },
  })
  .get('/recharge/packages?country=:country', ({ params }) => { throw new Error('Not implemented') }, {
    params: RechargeModel.ListOfPackagesParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Account Recharge'],
      summary: 'List of Packages',
      operationId: 'List of Packages',
    },
  })
  .put('/recharge/purchase/:package_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RechargeModel.PurchaseAPackageParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Account Recharge'],
      summary: 'Purchase a Package',
      operationId: 'Purchase a Package',
    },
  })
  .get('/recharge/transactions', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Account Recharge'],
      summary: 'Get Transactions',
      operationId: 'Get Transactions',
    },
  })
  .get('/recharge/transactions/:transaction_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RechargeModel.GetASpecificTransactionParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Account Recharge'],
      summary: 'Get a specific transaction',
      operationId: 'Get a specific transaction',
    },
  })
