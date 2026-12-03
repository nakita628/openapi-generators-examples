import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UrlsAggsQueriesSchema, UrlsAggsQuerySchema, UrlsQuerySchema } from '../components'

export const analysesHandler = new Hono()
  .get(
    '/analyses/:username/:project_slug',
    sValidator('param', type({ username: 'string', project_slug: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug',
    sValidator(
      'param',
      type({ username: 'string', project_slug: 'string', analysis_slug: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/crawl_statistics',
    sValidator(
      'param',
      type({ username: 'string', project_slug: 'string', analysis_slug: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/crawl_statistics/time',
    sValidator(
      'param',
      type({ username: 'string', project_slug: 'string', analysis_slug: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        frequency: "'1mn' | '5mn' | '60mn'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/crawl_statistics/urls/:list_type',
    sValidator(
      'param',
      type({
        username: 'string',
        project_slug: 'string',
        analysis_slug: 'string',
        list_type: "'crawled' | 'errors'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/ganalytics/orphan_urls/:medium/:source',
    sValidator(
      'param',
      type({
        username: 'string',
        project_slug: 'string',
        analysis_slug: 'string',
        medium: "'organic' | 'social'",
        source:
          "'all' | 'aol' | 'ask' | 'baidu' | 'bing' | 'facebook' | 'google' | 'google+' | 'linkedin' | 'naver' | 'pinterest' | 'reddit' | 'tumblr' | 'twitter' | 'yahoo' | 'yandex'",
      }),
    ),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/links/percentiles',
    sValidator(
      'param',
      type({ username: 'string', project_slug: 'string', analysis_slug: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/pagerank/lost',
    sValidator(
      'param',
      type({ username: 'string', project_slug: 'string', analysis_slug: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/sitemaps/report',
    sValidator(
      'param',
      type({ username: 'string', project_slug: 'string', analysis_slug: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/sitemaps/samples/out_of_config',
    sValidator(
      'param',
      type({ username: 'string', project_slug: 'string', analysis_slug: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/sitemaps/samples/sitemap_only',
    sValidator(
      'param',
      type({ username: 'string', project_slug: 'string', analysis_slug: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/top_domains/domains',
    sValidator(
      'param',
      type({ username: 'string', project_slug: 'string', analysis_slug: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/top_domains/subdomains',
    sValidator(
      'param',
      type({ username: 'string', project_slug: 'string', analysis_slug: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analyses/:username/:project_slug/:analysis_slug/urls',
    sValidator(
      'param',
      type({ username: 'string', project_slug: 'string', analysis_slug: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'area?': "'current' | 'disappeared' | 'new' | 'search_engines_orphans'",
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator('json', UrlsQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analyses/:username/:project_slug/:analysis_slug/urls/aggs',
    sValidator(
      'param',
      type({ username: 'string', project_slug: 'string', analysis_slug: 'string' }),
    ),
    sValidator(
      'query',
      type({ 'area?': "'current' | 'disappeared' | 'new' | 'search_engines_orphans'" }),
    ),
    sValidator('json', UrlsAggsQueriesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/urls/datamodel',
    sValidator(
      'param',
      type({ username: 'string', project_slug: 'string', analysis_slug: 'string' }),
    ),
    sValidator(
      'query',
      type({ 'area?': "'current' | 'disappeared' | 'new' | 'search_engines_orphans'" }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/urls/export',
    sValidator(
      'param',
      type({ username: 'string', project_slug: 'string', analysis_slug: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analyses/:username/:project_slug/:analysis_slug/urls/export',
    sValidator(
      'param',
      type({ username: 'string', project_slug: 'string', analysis_slug: 'string' }),
    ),
    sValidator(
      'query',
      type({ 'area?': "'current' | 'disappeared' | 'new' | 'search_engines_orphans'" }),
    ),
    sValidator('json', UrlsQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/urls/export/:url_export_id',
    sValidator(
      'param',
      type({
        username: 'string',
        project_slug: 'string',
        analysis_slug: 'string',
        url_export_id: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analyses/:username/:project_slug/:analysis_slug/urls/suggested_filters',
    sValidator(
      'param',
      type({ username: 'string', project_slug: 'string', analysis_slug: 'string' }),
    ),
    sValidator('query', type({ 'area?': "'current' | 'new'" })),
    sValidator('json', UrlsAggsQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/urls/:url',
    sValidator(
      'param',
      type({ username: 'string', project_slug: 'string', analysis_slug: 'string', url: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
