import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const queryExtensionHandler = new Hono().get(
  '/query.:extension',
  sValidator('param', type({ extension: "'atom' | 'rss' | 'html' | 'json'" })),
  sValidator(
    'query',
    type({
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
