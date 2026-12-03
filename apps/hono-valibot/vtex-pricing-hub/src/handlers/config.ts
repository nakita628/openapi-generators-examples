import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ConfigExternalPriceSourceRequestSchema } from '../components'

export const configHandler = new Hono().put(
  '/config',
  sValidator(
    'query',
    v.partial(v.object({ an: v.pipe(v.string(), v.metadata({ examples: ['apiexamples'] })) })),
  ),
  sValidator(
    'header',
    v.object({
      accept: v.optional(v.string(), 'application/json'),
      'content-type': v.optional(v.string(), 'application/json'),
      'x-vtex-api-appkey': v.optional(v.string(), '{{X-VTEX-API-AppKey}}'),
      'x-vtex-api-apptoken': v.optional(v.string(), '{{X-VTEX-API-AppToken}}'),
    }),
  ),
  sValidator('json', ConfigExternalPriceSourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
