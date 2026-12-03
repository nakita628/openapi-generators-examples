import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const BookSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['afd6'] })),
  name: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['The Shadow Out of Time'] }),
  ),
  year: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1934'] })),
})

export type Book = Schema.Schema.Type<typeof BookSchema>

export const SentenceSchema = Schema.Struct({
  book: Schema.optionalKey(BookSchema),
  id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['d75b3350'] })),
  sentence: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'Around the first week in July I developed an unaccountable set of mixed emotions about that general northeasterly region.',
      ],
    }),
  ),
})

export type Sentence = Schema.Schema.Type<typeof SentenceSchema>

export const getBooksHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(BookSchema)) }),
  ),
})

export const getBooksIdSentencesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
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
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(SentenceSchema)) }),
  ),
})

export const getSentencesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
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
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(SentenceSchema)) }),
  ),
})

export const getSentencesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(SentenceSchema) })),
})
