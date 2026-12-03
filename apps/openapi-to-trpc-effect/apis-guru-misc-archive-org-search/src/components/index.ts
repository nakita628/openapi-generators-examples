import { Schema } from 'effect'

export const CursorSchema = Schema.String.annotate({ description: 'A scroll handle' })

export type CursorSchema = Schema.Schema.Type<typeof CursorSchema>

export const ErrorSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  message: Schema.optionalKey(Schema.String),
})

export type ErrorSchema = Schema.Schema.Type<typeof ErrorSchema>

export const FieldSchema = Schema.String.annotate({ description: 'The name of a field' })

export type FieldSchema = Schema.Schema.Type<typeof FieldSchema>

export const HitSchema = Schema.Struct({}).annotate({
  description: 'One item returned (object of fields and values)',
})

export type HitSchema = Schema.Schema.Type<typeof HitSchema>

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

export type OrganicResultSchema = Schema.Schema.Type<typeof OrganicResultSchema>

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

export type ScrapeResultSchema = Schema.Schema.Type<typeof ScrapeResultSchema>
