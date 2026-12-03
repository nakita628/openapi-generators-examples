import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { SuperFundProductsSchema, APIExceptionSchema } from '../components'

export const superfundProductsHandler = new Hono().get(
  '/SuperfundProducts',
  describeRoute({
    security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
    tags: ['PayrollAu'],
    operationId: 'getSuperfundProducts',
    summary: 'Retrieves superfund products',
    responses: {
      '200': {
        description: 'search results matching criteria',
        content: {
          'application/json': {
            schema: resolver(SuperFundProductsSchema),
            example: {
              Id: '00000000-0000-0000-0000-000000000000',
              Status: 'OK',
              ProviderName: 'provider-name',
              DateTimeUTC: '/Date(1573570720295)/',
              SuperFundProducts: [
                {
                  USI: 'OSF0001AU',
                  ABN: '24248426878',
                  ProductName: 'Accumulate Plus (Commonwealth Bank Group Super)',
                },
              ],
            },
          },
        },
      },
      '400': {
        description: 'validation error for a bad request',
        content: { 'application/json': { schema: resolver(APIExceptionSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ ABN: z.string().exactOptional(), USI: z.string().exactOptional() }),
  ),
  validator('header', z.object({ 'xero-tenant-id': z.string() })),
  (c) => { throw new Error('Not implemented') },
)
