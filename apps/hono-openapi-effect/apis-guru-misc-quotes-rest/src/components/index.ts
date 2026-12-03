import { Effect, Schema } from 'effect'

export const NewQuoteSchema = Schema.Struct({
  author: Schema.optionalKey(Schema.String.annotate({ description: 'Author name of quote.' })),
  quote: Schema.String.annotate({ description: 'The Quote.' }),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Array of tags/categories.' }),
  ),
}).annotate({ identifier: 'NewQuote' })

export type NewQuote = Schema.Schema.Type<typeof NewQuoteSchema>

export const QuoteSchema = (() => {
  const M0 = NewQuoteSchema
  const M1 = Schema.Struct({
    id: Schema.String.annotate({
      description: 'Unique identifier representing a specific quote in theysaidso.com.',
    }),
    image: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Image URL that can be used for background to display this quote.',
      }),
    ),
    length: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Length of the quote string.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'Quote' })

export type Quote = Schema.Schema.Type<typeof QuoteSchema>

export const QODSchema = (() => {
  const M0 = QuoteSchema
  const M1 = Schema.Struct({
    date: Schema.String.annotate({ description: 'Date this quote of the day belongs to' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'QOD' })

export type QOD = Schema.Schema.Type<typeof QODSchema>

export const QuoteResponseSchema = Schema.Struct({
  contents: Schema.optionalKey(
    Schema.Struct({
      quotes: Schema.optionalKey(
        Schema.Array(QuoteSchema).annotate({ description: 'List of quotes' }),
      ),
    }),
  ),
  success: Schema.optionalKey(
    Schema.String.annotate({ description: 'Metadata about this successful call' }),
  ),
}).annotate({ identifier: 'QuoteResponse' })

export type QuoteResponse = Schema.Schema.Type<typeof QuoteResponseSchema>

export const XTheySaidSoApiSecretSecurityScheme = {
  in: 'header',
  name: 'X-TheySaidSo-Api-Secret',
  type: 'apiKey',
}
