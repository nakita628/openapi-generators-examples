import { Hono } from 'hono'
import { getGetcurrencyrateHandler } from '../routes'

export const getcurrencyrateHandler = new Hono().get(
  '/getcurrencyrate',
  getGetcurrencyrateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
