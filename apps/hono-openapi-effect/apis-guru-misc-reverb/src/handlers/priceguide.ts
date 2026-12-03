import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const priceguideHandler = new Hono().get(
  '/priceguide/:id/transactions/summary',
  describeRoute({
    description: 'Get a summary of transactions for a given price guide',
    responses: { default: { description: 'Unexpected error' } },
    summary: 'Get a summary of transactions for a given price guide',
    tags: ['priceguide'],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        number_of_months: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(3))),
        condition: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('used'))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
