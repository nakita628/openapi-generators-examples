import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const CountParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const InUrlPrefixesParamsSchema = type('string')
export const QParamsSchema = type('string')
export const StartParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const SubdomainsParamsSchema = type('string')

export const SearchResponseResponse = {
  content: {
    'application/atom+xml': {},
    'application/json': {},
    'application/rss+xml': {},
    'text/html': {},
  },
  description: 'Search results',
}

export const getDescriptionHandler = defineHandler({})

export const getQueryHandler = defineHandler({
  query: {
    '~standard': type({
      q: 'string',
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'subdomains?': 'string',
      'inUrlPrefixes?': 'string',
    })['~standard'],
  },
})

export const getQueryExtensionHandler = defineHandler({
  param: { '~standard': type({ extension: "'atom' | 'rss' | 'html' | 'json'" })['~standard'] },
  query: {
    '~standard': type({
      q: 'string',
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'subdomains?': 'string',
      'inUrlPrefixes?': 'string',
    })['~standard'],
  },
})
