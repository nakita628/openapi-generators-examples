import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const amzHandler = new Hono()
  .get(
    '/amz/amazon-lookup-buy-recommendations',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ url: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/amz/amazon-lookup-product',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ url: Schema.String, size: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/amz/amazon-search-by-keyword',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          keyword: Schema.String,
          domainCode: Schema.String,
          sortBy: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('relevanceblender')),
          ),
          numberOfProducts: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/amz/sort-options', (c) => { throw new Error('Not implemented') })
