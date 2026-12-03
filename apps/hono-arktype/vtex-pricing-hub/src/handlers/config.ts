import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ConfigExternalPriceSourceRequestSchema } from '../components'

export const configHandler = new Hono().put(
  '/config',
  sValidator('query', type({ 'an?': 'string' })),
  sValidator(
    'header',
    type({
      accept: 'string',
      'content-type': 'string',
      'x-vtex-api-appkey': 'string',
      'x-vtex-api-apptoken': 'string',
    }),
  ),
  sValidator('json', ConfigExternalPriceSourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
