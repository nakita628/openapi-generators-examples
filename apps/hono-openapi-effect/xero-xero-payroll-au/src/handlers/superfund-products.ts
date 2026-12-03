import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
            schema: resolver(Schema.toStandardSchemaV1(SuperFundProductsSchema)),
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
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIExceptionSchema)) },
        },
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        ABN: Schema.optionalKey(Schema.String),
        USI: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
