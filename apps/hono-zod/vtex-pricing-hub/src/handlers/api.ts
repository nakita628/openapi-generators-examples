import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { GetPricesRequestObjectSchema } from '../components'

export const apiHandler = new Hono().post(
  '/api/pricing-hub/prices',
  sValidator('query', z.object({ accountName: z.string().default('apiexamples') })),
  sValidator(
    'header',
    z.object({
      accept: z.string().default('application/json'),
      'content-type': z.string().default('application/json'),
      'x-vtex-api-appkey': z.string().default('{{X-VTEX-API-AppKey}}'),
      'x-vtex-api-apptoken': z.string().default('{{X-VTEX-API-AppToken}}'),
    }),
  ),
  sValidator('json', GetPricesRequestObjectSchema),
  (c) => { throw new Error('Not implemented') },
)
