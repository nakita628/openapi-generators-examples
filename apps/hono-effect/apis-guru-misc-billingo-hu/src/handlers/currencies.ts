import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CurrencySchema } from '../components'

export const currenciesHandler = new Hono().get(
  '/currencies',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ from: CurrencySchema, to: CurrencySchema })),
  ),
  (c) => { throw new Error('Not implemented') },
)
