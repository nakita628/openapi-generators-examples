import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputCurrencyFormatSchema } from '../components'

export const formatCurrencyHandler = new Hono().post(
  '/FormatCurrency',
  sValidator('json', Schema.toStandardSchemaV1(InputCurrencyFormatSchema)),
  (c) => { throw new Error('Not implemented') },
)
