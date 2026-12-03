import * as z from 'zod'

export const CountParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.number(),
)
export const InUrlPrefixesParamsSchema = z.string()
export const QParamsSchema = z.string()
export const StartParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.number(),
)
export const SubdomainsParamsSchema = z.string()

export const SearchResponseResponse = {
  content: {
    'application/atom+xml': {},
    'application/json': {},
    'application/rss+xml': {},
    'text/html': {},
  },
  description: 'Search results',
}
