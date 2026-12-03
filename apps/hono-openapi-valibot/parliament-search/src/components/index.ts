import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const CountParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
  ),
)
export const InUrlPrefixesParamsSchema = resolver(v.string())
export const QParamsSchema = resolver(v.string())
export const StartParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
  ),
)
export const SubdomainsParamsSchema = resolver(v.string())

export const SearchResponseResponse = {
  content: {
    'application/atom+xml': {},
    'application/json': {},
    'application/rss+xml': {},
    'text/html': {},
  },
  description: 'Search results',
}
