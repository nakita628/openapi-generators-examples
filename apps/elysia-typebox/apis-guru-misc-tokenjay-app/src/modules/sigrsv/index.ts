import { Elysia, t } from 'elysia'
import { SigrsvModel } from './model'

export const sigrsv = new Elysia()
  .get('/sigrsv/exchange', ({ query }) => { throw new Error('Not implemented') }, {
    query: SigrsvModel.doSigmaRsvExchangeQuery,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: {
      tags: ['ageUsd'],
      summary: 'Builds ErgoPayRequest for SigRSV exchange',
      operationId: 'doSigmaRsvExchange',
    },
  })
  .get('/sigrsv/exchange/:amount/info', ({ params }) => { throw new Error('Not implemented') }, {
    params: SigrsvModel.calcSigmaRsvExchangeParams,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: {
      tags: ['ageUsd'],
      summary: 'Calculates SigRSV exchange',
      operationId: 'calcSigmaRsvExchange',
    },
  })
  .get('/sigrsv/price', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: {
      tags: ['ageUsd'],
      summary: 'Lists price and available volume for SigmaRSV',
      operationId: 'getSigmaRsvPrice',
    },
  })
