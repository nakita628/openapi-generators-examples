import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  usage: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        from: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Period Start Date',
                            readOnly: true,
                          }),
                        ),
                        to: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Period End Date',
                            readOnly: true,
                          }),
                        ),
                        product: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Product', readOnly: true }),
                        ),
                        variable: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Variable', readOnly: true }),
                        ),
                        description: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Description', readOnly: true }),
                        ),
                        quantity: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Quantity', readOnly: true }),
                        ),
                        unit: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Unit', readOnly: true }),
                        ),
                      }).annotate({ description: 'Usage' }),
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
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
