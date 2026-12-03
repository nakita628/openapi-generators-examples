import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputCurrencyConversionSchema } from '../components'

export const convertCurrencyHandler = new Hono().post(
  '/ConvertCurrency',
  tbValidator('json', InputCurrencyConversionSchema),
  (c) => { throw new Error('Not implemented') },
)
