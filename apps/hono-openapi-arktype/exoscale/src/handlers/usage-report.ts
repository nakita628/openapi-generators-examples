import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const usageReportHandler = new Hono().get(
  '/usage-report',
  describeRoute({
    tags: ['organization'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': {
            schema: resolver(
              type({
                'usage?': type(
                  type({
                    'from?': type('string').describe('Period Start Date'),
                    'to?': type('string').describe('Period End Date'),
                    'product?': type('string').describe('Product'),
                    'variable?': type('string').describe('Variable'),
                    'description?': type('string').describe('Description'),
                    'quantity?': type('string').describe('Quantity'),
                    'unit?': type('string').describe('Unit'),
                  }).describe('Usage'),
                ).array(),
              }),
            ),
          },
        },
      },
    },
    description: 'Returns aggregated usage reports for an organization',
    summary: 'Retrieve organization usage reports',
    operationId: 'get-usage-report',
  }),
  validator('query', type({ 'period?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
