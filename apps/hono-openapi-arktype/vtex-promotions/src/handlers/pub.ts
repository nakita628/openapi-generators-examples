import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import { CalculatediscountsandtaxesBundlesRequestSchema } from '../components'

export const pubHandler = new Hono().post(
  '/pub/bundles',
  describeRoute({
    deprecated: false,
    description: 'Calculate discounts and taxes',
    operationId: 'Calculatediscountsandtaxes(Bundles)',
    responses: { '200': { description: 'OK' } },
    servers: [
      {
        url: 'http://example.com/.{environment}.com.br/api/rnb',
        variables: { environment: { default: 'vtexcommercestable' } },
      },
    ],
    summary: 'Calculate discounts and taxes (Bundles)',
    tags: ['Bundles'],
  }),
  validator('header', type({ 'content-type': 'string', accept: 'string' })),
  validator('json', CalculatediscountsandtaxesBundlesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
