import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputCurrencyFormatSchema } from '../components'

export const formatCurrencyHandler = new Hono().post(
  '/FormatCurrency',
  tbValidator('json', InputCurrencyFormatSchema),
  (c) => { throw new Error('Not implemented') },
)
