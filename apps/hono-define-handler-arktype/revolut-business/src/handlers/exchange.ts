import { Hono } from 'hono'
import { postExchangeHandler } from '../routes'

export const exchangeHandler = new Hono().post(
  '/exchange',
  postExchangeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
