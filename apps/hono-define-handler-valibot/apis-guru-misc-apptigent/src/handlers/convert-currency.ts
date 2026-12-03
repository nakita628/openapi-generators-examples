import { Hono } from 'hono'
import { postConvertCurrencyHandler } from '../routes'

export const convertCurrencyHandler = new Hono().post(
  '/ConvertCurrency',
  postConvertCurrencyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
