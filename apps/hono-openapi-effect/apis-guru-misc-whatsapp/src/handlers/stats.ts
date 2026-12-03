import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const statsHandler = new Hono()
  .get(
    '/stats/app',
    describeRoute({
      deprecated: false,
      operationId: 'GetAppStats',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: '',
        },
      },
      summary: 'Get-App-Stats',
      tags: ['Health'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/db',
    describeRoute({
      deprecated: false,
      operationId: 'GetDbStats',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: '',
        },
      },
      summary: 'Get-DB-Stats',
      tags: ['Health'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
