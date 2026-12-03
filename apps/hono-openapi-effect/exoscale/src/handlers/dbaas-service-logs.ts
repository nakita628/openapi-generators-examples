import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { DbaasServiceLogsSchema, EnumSortOrderSchema } from '../components'

export const dbaasServiceLogsHandler = new Hono().post(
  '/dbaas-service-logs/:service-name',
  describeRoute({
    tags: ['dbaas'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DbaasServiceLogsSchema)),
          },
        },
      },
    },
    description: 'Get logs of DBaaS service',
    summary: 'Get logs of DBaaS service',
    operationId: 'get-dbaas-service-logs',
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ 'service-name': Schema.String }))),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        limit: Schema.optionalKey(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
              Schema.isLessThanOrEqualToBigInt(500n),
            )
            .annotate({
              description: 'How many log entries to receive at most, up to 500 (default: 100)',
            }),
        ),
        'sort-order': Schema.optionalKey(
          EnumSortOrderSchema.annotate({
            description: 'Sort order for log messages (default: desc)',
          }),
        ),
        offset: Schema.optionalKey(
          Schema.String.annotate({ description: 'Opaque offset identifier' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
