import { Hono } from 'hono'
import { postGetExchangeRateHandler } from '../routes'

export const getExchangeRateHandler = new Hono().post(
  '/getExchangeRate',
  postGetExchangeRateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
