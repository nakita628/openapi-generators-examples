import { Hono } from 'hono'
import { getExchangesHandler } from '../routes'

export const exchangesHandler = new Hono().get(
  '/exchanges',
  getExchangesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
