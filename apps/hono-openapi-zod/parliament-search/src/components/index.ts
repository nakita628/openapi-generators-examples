import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const CountParamsSchema = resolver(
  z.preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  ),
)
export const InUrlPrefixesParamsSchema = resolver(z.string())
export const QParamsSchema = resolver(z.string())
export const StartParamsSchema = resolver(
  z.preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  ),
)
export const SubdomainsParamsSchema = resolver(z.string())

export const SearchResponseResponse = {
  content: {
    'application/atom+xml': {},
    'application/json': {},
    'application/rss+xml': {},
    'text/html': {},
  },
  description: 'Search results',
}
