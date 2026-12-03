import { Elysia } from 'elysia'
import { CryptoModel } from './model'

export const crypto = new Elysia().get('/crypto/v1/exchanges', ({ query }) => { throw new Error('Not implemented') }, {
  query: CryptoModel.get_crypto_v1_exchangesQuery,
  response: {
    200: CryptoModel.get_crypto_v1_exchangesResponse200,
    400: CryptoModel.get_crypto_v1_exchangesResponse400,
  },
  detail: {
    tags: ['global_crypto'],
    description:
      'Global cryptocurrency exchanges and digital asset trading platforms, including major centralized exchanges (Coinbase, Binance, Bitfinex, etc.) that facilitate trading of cryptocurrencies and digital tokens worldwide.',
    operationId: 'get_crypto_v1_exchanges',
  },
})
