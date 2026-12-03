import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const servicesHandler = new Hono().get(
  '/services',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        mobile: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literal(1))),
        funcs: Schema.Literal('getLatestNewsForChatGPT'),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
