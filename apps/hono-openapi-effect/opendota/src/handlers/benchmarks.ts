import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { BenchmarksResponseSchema } from '../components'

export const benchmarksHandler = new Hono().get(
  '/benchmarks',
  describeRoute({
    operationId: 'get_benchmarks',
    summary: 'GET /benchmarks',
    description: 'Benchmarks of average stat values for a hero',
    tags: ['benchmarks'],
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json; charset=utf-8': {
            schema: resolver(Schema.toStandardSchemaV1(BenchmarksResponseSchema)),
          },
        },
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        hero_id: Schema.String,
        bracket: Schema.optionalKey(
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
        role: Schema.optionalKey(Schema.Literals(['core', 'support'])),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
