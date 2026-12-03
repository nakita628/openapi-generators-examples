import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { GetPricesRequestObjectSchema } from '../components'

export const apiHandler = new Hono().post(
  '/api/pricing-hub/prices',
  sValidator('query', v.object({ accountName: v.optional(v.string(), 'apiexamples') })),
  sValidator(
    'header',
    v.object({
      accept: v.optional(v.string(), 'application/json'),
      'content-type': v.optional(v.string(), 'application/json'),
      'x-vtex-api-appkey': v.optional(v.string(), '{{X-VTEX-API-AppKey}}'),
      'x-vtex-api-apptoken': v.optional(v.string(), '{{X-VTEX-API-AppToken}}'),
    }),
  ),
  sValidator('json', GetPricesRequestObjectSchema),
  (c) => { throw new Error('Not implemented') },
)
