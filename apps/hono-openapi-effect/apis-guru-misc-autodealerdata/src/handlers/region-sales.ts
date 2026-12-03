import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { GenericResponseSchema, HTTPValidationErrorSchema } from '../components'

export const regionSalesHandler = new Hono().get(
  '/regionSales',
  describeRoute({
    description:
      "Premium. Get regional sales by brand and month, broken down by day. Most recent data is typically only 2 days old for this endpoint.\n    \nThe month field is in YYYY-MM-DD format. For example if you wanted sales data from April of 2020 the month field would be '2020-04-01'\n\nData availability depends on region and goes back up to 2016.",
    operationId: 'getDealerSales_regionSales_get',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GenericResponseSchema)),
          },
        },
        description: 'Successful Response',
      },
      '422': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
          },
        },
        description: 'Validation Error',
      },
    },
    summary: 'Premium. Brand sales by region and month',
    tags: ['Sales Data', 'Premium', 'Analyst Plan Or Greater'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        jwt: Schema.String,
        brandName: Schema.String,
        regionName: Schema.String,
        month: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
