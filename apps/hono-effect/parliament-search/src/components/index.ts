import { Schema, SchemaTransformation } from 'effect'

export const CountParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
).pipe(
  Schema.decodeTo(
    Schema.Finite,
    SchemaTransformation.transform({
      decode: (input) => Number(input),
      encode: (output) => String(output),
    }),
  ),
)
export const InUrlPrefixesParamsSchema = Schema.String
export const QParamsSchema = Schema.String
export const StartParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
).pipe(
  Schema.decodeTo(
    Schema.Finite,
    SchemaTransformation.transform({
      decode: (input) => Number(input),
      encode: (output) => String(output),
    }),
  ),
)
export const SubdomainsParamsSchema = Schema.String

export const SearchResponseResponse = {
  content: {
    'application/atom+xml': {},
    'application/json': {},
    'application/rss+xml': {},
    'text/html': {},
  },
  description: 'Search results',
}
