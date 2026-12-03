import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputCurrencyConversionSchema } from '../components'

export const convertCurrencyHandler = new Hono().post(
  '/ConvertCurrency',
  sValidator('json', Schema.toStandardSchemaV1(InputCurrencyConversionSchema)),
  (c) => { throw new Error('Not implemented') },
)
