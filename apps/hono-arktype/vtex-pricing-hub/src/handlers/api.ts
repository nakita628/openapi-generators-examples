import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetPricesRequestObjectSchema } from '../components'

export const apiHandler = new Hono().post(
  '/api/pricing-hub/prices',
  sValidator('query', type({ accountName: 'string' })),
  sValidator(
    'header',
    type({
      accept: 'string',
      'content-type': 'string',
      'x-vtex-api-appkey': 'string',
      'x-vtex-api-apptoken': 'string',
    }),
  ),
  sValidator('json', GetPricesRequestObjectSchema),
  (c) => { throw new Error('Not implemented') },
)
