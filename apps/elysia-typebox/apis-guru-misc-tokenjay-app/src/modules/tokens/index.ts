import { Elysia, t } from 'elysia'
import { TokensModel } from './model'

export const tokens = new Elysia()
  .get('/tokens/check/:tokenId/:tokenName', ({ params }) => { throw new Error('Not implemented') }, {
    params: TokensModel.checkTokenParams,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: {
      tags: ['tokenVerification'],
      summary: 'Check a token verification',
      operationId: 'checkToken',
    },
  })
  .get('/tokens/listBlocked', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: {
      tags: ['tokenVerification'],
      summary: 'Lists all blocked tokens',
      operationId: 'listBlocked',
    },
  })
  .get('/tokens/listGenuine', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: {
      tags: ['tokenVerification'],
      summary: 'Lists all genuine tokens known',
      operationId: 'listGenuine',
    },
  })
  .get('/tokens/prices/all', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: {
      tags: ['tokenPrices'],
      summary: 'Lists all token prices and available volume',
      operationId: 'getTokenPrices',
    },
  })
  .get('/tokens/prices/:tokenId', ({ params }) => { throw new Error('Not implemented') }, {
    params: TokensModel.getTokenPriceParams,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: {
      tags: ['tokenPrices'],
      summary: 'Lists price and available volume for a certain token',
      operationId: 'getTokenPrice',
    },
  })
