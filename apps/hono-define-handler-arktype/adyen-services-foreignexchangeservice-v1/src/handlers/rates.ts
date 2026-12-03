import { Hono } from 'hono'
import { postRatesCalculateHandler } from '../routes'

export const ratesHandler = new Hono().post(
  '/rates/calculate',
  postRatesCalculateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
