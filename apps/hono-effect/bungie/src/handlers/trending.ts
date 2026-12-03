import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const trendingHandler = new Hono()
  .get('/Trending/Categories/', (c) => { throw new Error('Not implemented') })
  .get(
    '/Trending/Categories/:categoryId/:pageNumber/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          categoryId: Schema.String,
          pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Trending/Details/:trendingEntryType/:identifier/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          identifier: Schema.String,
          trendingEntryType: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({
              description: 'The known entity types that you can have returned from Trending.',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
