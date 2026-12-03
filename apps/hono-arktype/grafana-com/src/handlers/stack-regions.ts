import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const stackRegionsHandler = new Hono()
  .get(
    '/stack-regions',
    sValidator(
      'query',
      type({
        'countryCode?': 'string',
        'direction?': "'asc' | 'desc'",
        'id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'idIn?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'labels?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'orderBy?': "'id' | 'createdAt' | 'updatedAt' | 'sortOrder'",
        'orgId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'provider?': "'aws' | 'gcp' | 'azure' | 'fedramp-palantir' | 'metal'",
        'providerRegion?': 'string',
        'slug?': 'string',
        'slugIn?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stack-regions/closest',
    sValidator(
      'query',
      type({
        'orgId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'provider?': "'aws' | 'gcp' | 'azure' | 'fedramp-palantir' | 'metal'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
