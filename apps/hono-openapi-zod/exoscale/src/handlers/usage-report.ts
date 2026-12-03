import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              z.object({
                usage: z
                  .array(
                    z
                      .object({
                        from: z
                          .string()
                          .meta({ description: 'Period Start Date', readOnly: true })
                          .exactOptional(),
                        to: z
                          .string()
                          .meta({ description: 'Period End Date', readOnly: true })
                          .exactOptional(),
                        product: z
                          .string()
                          .meta({ description: 'Product', readOnly: true })
                          .exactOptional(),
                        variable: z
                          .string()
                          .meta({ description: 'Variable', readOnly: true })
                          .exactOptional(),
                        description: z
                          .string()
                          .meta({ description: 'Description', readOnly: true })
                          .exactOptional(),
                        quantity: z
                          .string()
                          .meta({ description: 'Quantity', readOnly: true })
                          .exactOptional(),
                        unit: z
                          .string()
                          .meta({ description: 'Unit', readOnly: true })
                          .exactOptional(),
                      })
                      .meta({ description: 'Usage' }),
                  )
                  .exactOptional(),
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
  validator('query', z.object({ period: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
