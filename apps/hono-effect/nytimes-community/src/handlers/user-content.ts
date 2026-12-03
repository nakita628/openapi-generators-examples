import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const userContentHandler = new Hono()
  .get(
    '/user-content/by-date.json',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ date: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/user-content/recent.json', (c) => { throw new Error('Not implemented') })
  .get(
    '/user-content/url.json',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ url: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user-content/user.json',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
