import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetExchangeRateRequestSchema } from '../components'

export const getExchangeRateHandler = new Hono().post(
  '/getExchangeRate',
  sValidator('header', type({ authorization: 'string' })),
  sValidator('json', GetExchangeRateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
