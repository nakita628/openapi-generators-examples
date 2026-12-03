import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputCurrencyFormatSchema } from '../components'

export const formatCurrencyHandler = new Hono().post(
  '/FormatCurrency',
  sValidator('json', InputCurrencyFormatSchema),
  (c) => { throw new Error('Not implemented') },
)
