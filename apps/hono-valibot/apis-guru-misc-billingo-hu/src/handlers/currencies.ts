import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CurrencySchema } from '../components'

export const currenciesHandler = new Hono().get(
  '/currencies',
  sValidator('query', v.object({ from: CurrencySchema, to: CurrencySchema })),
  (c) => { throw new Error('Not implemented') },
)
