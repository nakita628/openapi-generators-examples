import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ConfigExternalPriceSourceRequestSchema } from '../components'

export const configHandler = new Hono().put(
  '/config',
  describeRoute({
    description:
      'This route facilitates setting up an external price source in Pricing Hub. It also allows you to activate or deactivate that source in a given account. \r\n\r\n>ℹ️ This feature is in closed beta, available only for selected customers. If you have any questions, contact our [Support](https://support.vtex.com/hc/en-us/requests). ',
    operationId: 'ConfigExternalPriceSource',
    responses: { '200': { description: 'OK' } },
    summary: 'Configure External Price Source',
    tags: ['Pricing Hub Prices'],
  }),
  validator(
    'query',
    v.partial(v.object({ an: v.pipe(v.string(), v.metadata({ examples: ['apiexamples'] })) })),
  ),
  validator(
    'header',
    v.object({
      accept: v.optional(v.string(), 'application/json'),
      'content-type': v.optional(v.string(), 'application/json'),
      'x-vtex-api-appkey': v.optional(v.string(), '{{X-VTEX-API-AppKey}}'),
      'x-vtex-api-apptoken': v.optional(v.string(), '{{X-VTEX-API-AppToken}}'),
    }),
  ),
  validator('json', ConfigExternalPriceSourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
