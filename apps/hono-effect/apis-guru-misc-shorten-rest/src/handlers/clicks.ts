import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { ClicksFilterModelSchema } from '../components'

export const clicksHandler = new Hono()
  .get(
    '/clicks',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          continueFrom: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clicks/pg',
    sValidator('json', Schema.toStandardSchemaV1(ClicksFilterModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
