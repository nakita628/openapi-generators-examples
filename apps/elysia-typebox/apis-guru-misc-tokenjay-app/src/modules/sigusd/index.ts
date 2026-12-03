import { Elysia, t } from 'elysia'
import { SigusdModel } from './model'

export const sigusd = new Elysia()
  .get('/sigusd/exchange', ({ query }) => { throw new Error('Not implemented') }, {
    query: SigusdModel.doSigmaUsdExchangeQuery,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: {
      tags: ['ageUsd'],
      summary: 'Builds ErgoPayRequest for SigUSD exchange',
      operationId: 'doSigmaUsdExchange',
    },
  })
  .get('/sigusd/exchange/:amount/info', ({ params }) => { throw new Error('Not implemented') }, {
    params: SigusdModel.calcSigmaUsdExchangeParams,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: {
      tags: ['ageUsd'],
      summary: 'Calculates SigUSD exchange',
      operationId: 'calcSigmaUsdExchange',
    },
  })
  .get('/sigusd/price', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: {
      tags: ['ageUsd'],
      summary: 'Lists price and available volume for SigmaUSD',
      operationId: 'getSigmaUsdPrice',
    },
  })
