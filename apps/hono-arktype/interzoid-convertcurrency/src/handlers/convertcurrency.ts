import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const convertcurrencyHandler = new Hono().get(
  '/convertcurrency',
  sValidator('query', type({ license: 'string', from: 'string', to: 'string', amount: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
