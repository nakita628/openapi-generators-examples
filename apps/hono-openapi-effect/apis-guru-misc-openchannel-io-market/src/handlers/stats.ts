import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { TotalSchema } from '../components'

export const statsHandler = new Hono()
  .post(
    '/stats/increment/:field',
    describeRoute({
      description: 'increment a statistics field',
      responses: { default: { description: 'OK' } },
      summary: 'Increments a statistics field',
      tags: ['stats: Find marketplace statistics'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ field: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String,
          userId: Schema.optionalKey(Schema.String),
          value: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          date: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/series/:period/:fields',
    describeRoute({
      description:
        'Return a timeseries nested array containing date and value. Example: [[1406520000000,2],[1406606400000,34],[1406692800000,245],...]',
      responses: {
        default: {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Array(Schema.Struct({})))),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Return a timeseries for a particular field',
      tags: ['stats: Find marketplace statistics'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ period: Schema.Literals(['day', 'month']), fields: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          end: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          query: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/total',
    describeRoute({
      responses: {
        default: {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(TotalSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Returns the total number of events for a particular field.',
      tags: ['stats: Find marketplace statistics'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String,
          query: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          end: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
