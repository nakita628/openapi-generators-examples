import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CurrencySchema } from '../components'

export const currenciesHandler = new Hono().get(
  '/currencies',
  sValidator('query', z.object({ from: CurrencySchema, to: CurrencySchema })),
  (c) => { throw new Error('Not implemented') },
)
