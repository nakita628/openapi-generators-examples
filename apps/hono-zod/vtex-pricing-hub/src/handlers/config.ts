import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ConfigExternalPriceSourceRequestSchema } from '../components'

export const configHandler = new Hono().put(
  '/config',
  sValidator(
    'query',
    z.object({
      an: z
        .string()
        .meta({ examples: ['apiexamples'] })
        .exactOptional(),
    }),
  ),
  sValidator(
    'header',
    z.object({
      accept: z.string().default('application/json'),
      'content-type': z.string().default('application/json'),
      'x-vtex-api-appkey': z.string().default('{{X-VTEX-API-AppKey}}'),
      'x-vtex-api-apptoken': z.string().default('{{X-VTEX-API-AppToken}}'),
    }),
  ),
  sValidator('json', ConfigExternalPriceSourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
