import { Hono } from 'hono'
import { getCryptoV1ExchangesHandler } from '../routes'

export const cryptoHandler = new Hono().get(
  '/crypto/v1/exchanges',
  getCryptoV1ExchangesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
