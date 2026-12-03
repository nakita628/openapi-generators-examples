import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator(
    'header',
    z.object({
      'content-type': z.string().default('application/json'),
      accept: z.string().default('application/json'),
    }),
  ),
  validator('json', CalculatediscountsandtaxesBundlesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
