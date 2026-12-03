import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { PortfolioModelSchema } from '../components'

export const reportHandler = new Hono()
  .get(
    '/report/performance/sku-rationalization/:planningLevelId',
    describeRoute({
      description: 'SKU rationalization report',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PortfolioModelSchema))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PortfolioModelSchema))),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PortfolioModelSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'SKU rationalization report',
      tags: ['Reporting and Monitoring'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          planningLevelId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/performance/:planningLevelId',
    describeRoute({
      description: 'Month over month performance per planning level',
      responses: { '200': { description: 'Success' } },
      summary: 'Month over month performance per planning level',
      tags: ['Reporting and Monitoring'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ planningLevelId: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/planning-level/organization',
    describeRoute({
      description: 'Get list of plannign levels by organization',
      responses: { '200': { description: 'Success' } },
      summary: 'Get list of plannign levels by organization',
      tags: ['Reporting and Monitoring'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/planning-level/user',
    describeRoute({
      description: 'Get list of plannign levels by user',
      responses: { '200': { description: 'Success' } },
      summary: 'Get list of plannign levels by user',
      tags: ['Reporting and Monitoring'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/user',
    describeRoute({
      description: 'Get usage statistics per user',
      responses: { '200': { description: 'Success' } },
      summary: 'Get usage statistics per user',
      tags: ['Reporting and Monitoring'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
