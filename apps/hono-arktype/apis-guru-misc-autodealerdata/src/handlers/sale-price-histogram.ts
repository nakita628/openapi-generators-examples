import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const salePriceHistogramHandler = new Hono().get(
  '/salePriceHistogram',
  sValidator(
    'query',
    type({ jwt: 'string', modelName: 'string', brandName: 'string', 'regionName?': 'string' }),
  ),
  (c) => { throw new Error('Not implemented') },
)
