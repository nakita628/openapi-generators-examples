import { Hono } from 'hono'
import { getForexV1ExchangesHandler } from '../routes'

export const forexHandler = new Hono().get(
  '/forex/v1/exchanges',
  getForexV1ExchangesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
