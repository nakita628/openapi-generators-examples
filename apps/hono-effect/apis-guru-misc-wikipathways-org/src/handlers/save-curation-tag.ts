import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const saveCurationTagHandler = new Hono().get(
  '/saveCurationTag',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        pwId: Schema.String,
        tagName: Schema.String,
        text: Schema.String,
        revision: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        auth: Schema.String,
        username: Schema.String,
        format: Schema.Literals(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('xml')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
