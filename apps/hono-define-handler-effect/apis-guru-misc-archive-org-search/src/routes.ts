import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const CursorSchema = Schema.String.annotate({ description: 'A scroll handle' })

export type Cursor = Schema.Schema.Type<typeof CursorSchema>

export const ErrorSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  message: Schema.optionalKey(Schema.String),
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const FieldSchema = Schema.String.annotate({ description: 'The name of a field' })

export type Field = Schema.Schema.Type<typeof FieldSchema>

export const HitSchema = Schema.Struct({}).annotate({
  description: 'One item returned (object of fields and values)',
})

export type Hit = Schema.Schema.Type<typeof HitSchema>

export const OrganicResultSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(10000),
    ).annotate({ description: 'Number of results returned' }),
  ),
  items: Schema.optionalKey(Schema.Array(HitSchema)),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'Approximate number of results meeting query',
    }),
  ),
}).annotate({ description: 'The result of a organic search request' })

export type OrganicResult = Schema.Schema.Type<typeof OrganicResultSchema>

export const ScrapeResultSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(10000),
    ).annotate({ description: 'Number of results returned' }),
  ),
  cursor: Schema.optionalKey(CursorSchema),
  items: Schema.optionalKey(Schema.Array(HitSchema)),
  previous: Schema.optionalKey(CursorSchema),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'Total number of results from this cursor point',
    }),
  ),
}).annotate({ description: 'The result of a scrape request' })

export type ScrapeResult = Schema.Schema.Type<typeof ScrapeResultSchema>

export const CallbackParamsSchema = Schema.String
export const CursorParamsSchema = Schema.String
export const FieldParamsSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 250, {
    expected: 'a string of at most 250 characters',
  }),
).pipe(Schema.withDecodingDefaultType(Effect.succeed('identifier')))
export const QueryParamsSchema = Schema.String
export const SizeParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(10), Schema.isLessThanOrEqualTo(10000))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000)))
export const SortParamsSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 5, {
    expected: 'a string of at least 5 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 250, {
    expected: 'a string of at most 250 characters',
  }),
)
export const TotalOnlyParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
)
  .pipe(
    Schema.decodeTo(
      Schema.Boolean,
      SchemaTransformation.transform({
        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
        encode: (output) => (output ? 'true' : 'false'),
      }),
    ),
  )
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))

export const getSearchV1FieldsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ callback: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Array(FieldSchema)),
})

export const getSearchV1OrganicHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      q: Schema.optionalKey(Schema.String),
      field: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed('identifier'))),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(10), Schema.isLessThanOrEqualTo(10000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
      total_only: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      callback: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OrganicResultSchema),
})

export const getSearchV1ScrapeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      q: Schema.optionalKey(Schema.String),
      field: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed('identifier'))),
      sort: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 5, {
            expected: 'a string of at least 5 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(10), Schema.isLessThanOrEqualTo(10000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
      cursor: Schema.optionalKey(Schema.String),
      total_only: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      callback: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ScrapeResultSchema),
})
