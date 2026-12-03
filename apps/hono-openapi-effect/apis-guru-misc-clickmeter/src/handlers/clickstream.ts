import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHitSchema } from '../components'

export const clickstreamHandler = new Hono().get(
  '/clickstream',
  describeRoute({
    deprecated: false,
    operationId: 'ClickStream_Get',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHitSchema,
              ),
            ),
          },
          'text/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHitSchema,
              ),
            ),
          },
        },
        description: '',
      },
      '401': { description: 'Unauthorized' },
      '500': { description: 'Internal Server Error' },
    },
    summary: 'Retrieve the latest list of events of this account. Limited to last 100.',
    tags: ['ClickStream'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        group: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        ),
        datapoint: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        ),
        conversion: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        ),
        pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
        filter: Schema.optionalKey(
          Schema.Literals(['', 'spiders', 'uniques', 'nonuniques', 'conversions']),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
