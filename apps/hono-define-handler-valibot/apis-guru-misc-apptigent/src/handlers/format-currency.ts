import { Hono } from 'hono'
import { postFormatCurrencyHandler } from '../routes'

export const formatCurrencyHandler = new Hono().post(
  '/FormatCurrency',
  postFormatCurrencyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
