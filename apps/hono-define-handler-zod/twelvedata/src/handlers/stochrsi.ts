import { Hono } from 'hono'
import { getStochrsiHandler } from '../routes'

export const stochrsiHandler = new Hono().get(
  '/stochrsi',
  getStochrsiHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
