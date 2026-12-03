import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { ApiKeyParamSchema, FilterParamSchema, PafPostcodeSchema } from '../components'

export const postcodesHandler = new Hono().get(
  '/postcodes/:postcode',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ postcode: PafPostcodeSchema }))),
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        api_key: Schema.optionalKey(ApiKeyParamSchema),
        filter: Schema.optionalKey(FilterParamSchema),
        page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
          .annotate({
            description:
              '0 indexed indicator of the page of results to receive. Virtually all postcode results are returned on page 0. \n\nA small number of Multiple Residence postcodes may need pagination (i.e. have more than 100 premises).\n',
            jsonSchemaExamples: [0],
          }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
