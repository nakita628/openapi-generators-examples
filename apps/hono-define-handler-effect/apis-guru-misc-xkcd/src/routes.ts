import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const ComicSchema = Schema.Struct({
  alt: Schema.optionalKey(Schema.String),
  day: Schema.optionalKey(Schema.String),
  img: Schema.optionalKey(Schema.String),
  link: Schema.optionalKey(Schema.String),
  month: Schema.optionalKey(Schema.String),
  news: Schema.optionalKey(Schema.String),
  num: Schema.optionalKey(Schema.Number),
  safe_title: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  transcript: Schema.optionalKey(Schema.String),
  year: Schema.optionalKey(Schema.String),
})

export type Comic = Schema.Schema.Type<typeof ComicSchema>

export const getInfo0JsonHandler = defineHandler({})

export const getComicIdInfo0JsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      comicId: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
})
