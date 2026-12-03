import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CurrencySchema } from '../components'

export const currenciesHandler = new Hono().get(
  '/currencies',
  sValidator('query', type({ from: CurrencySchema, to: CurrencySchema })),
  (c) => { throw new Error('Not implemented') },
)
