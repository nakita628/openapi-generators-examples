import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.partial(
                v.object({
                  usage: v.array(
                    v.pipe(
                      v.partial(
                        v.object({
                          from: v.pipe(
                            v.string(),
                            v.description('Period Start Date'),
                            v.metadata({ readOnly: true }),
                          ),
                          to: v.pipe(
                            v.string(),
                            v.description('Period End Date'),
                            v.metadata({ readOnly: true }),
                          ),
                          product: v.pipe(
                            v.string(),
                            v.description('Product'),
                            v.metadata({ readOnly: true }),
                          ),
                          variable: v.pipe(
                            v.string(),
                            v.description('Variable'),
                            v.metadata({ readOnly: true }),
                          ),
                          description: v.pipe(
                            v.string(),
                            v.description('Description'),
                            v.metadata({ readOnly: true }),
                          ),
                          quantity: v.pipe(
                            v.string(),
                            v.description('Quantity'),
                            v.metadata({ readOnly: true }),
                          ),
                          unit: v.pipe(
                            v.string(),
                            v.description('Unit'),
                            v.metadata({ readOnly: true }),
                          ),
                        }),
                      ),
                      v.description('Usage'),
                    ),
                  ),
                }),
              ),
            ),
          },
        },
      },
    },
    description: 'Returns aggregated usage reports for an organization',
    summary: 'Retrieve organization usage reports',
    operationId: 'get-usage-report',
  }),
  validator('query', v.partial(v.object({ period: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
