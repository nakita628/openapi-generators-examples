import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputCurrencyConversionSchema } from '../components'

export const convertCurrencyHandler = new Hono().post(
  '/ConvertCurrency',
  sValidator('json', InputCurrencyConversionSchema),
  (c) => { throw new Error('Not implemented') },
)
