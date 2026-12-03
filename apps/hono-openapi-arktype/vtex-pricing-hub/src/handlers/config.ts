import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('query', type({ 'an?': 'string' })),
  validator(
    'header',
    type({
      accept: 'string',
      'content-type': 'string',
      'x-vtex-api-appkey': 'string',
      'x-vtex-api-apptoken': 'string',
    }),
  ),
  validator('json', ConfigExternalPriceSourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
