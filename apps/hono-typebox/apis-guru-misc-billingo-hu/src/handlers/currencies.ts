import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CurrencySchema } from '../components'

export const currenciesHandler = new Hono().get(
  '/currencies',
  tbValidator('query', Type.Object({ from: CurrencySchema, to: CurrencySchema })),
  (c) => { throw new Error('Not implemented') },
)
