import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UrlsAggsQueriesSchema, UrlsAggsQuerySchema, UrlsQuerySchema } from '../components'

export const analysesHandler = new Hono()
  .get(
    '/analyses/:username/:project_slug',
    sValidator('param', z.object({ username: z.string(), project_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug',
    sValidator(
      'param',
      z.object({ username: z.string(), project_slug: z.string(), analysis_slug: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/crawl_statistics',
    sValidator(
      'param',
      z.object({ username: z.string(), project_slug: z.string(), analysis_slug: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/crawl_statistics/time',
    sValidator(
      'param',
      z.object({ username: z.string(), project_slug: z.string(), analysis_slug: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        frequency: z.enum(['1mn', '5mn', '60mn']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/crawl_statistics/urls/:list_type',
    sValidator(
      'param',
      z.object({
        username: z.string(),
        project_slug: z.string(),
        analysis_slug: z.string(),
        list_type: z.enum(['crawled', 'errors']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/ganalytics/orphan_urls/:medium/:source',
    sValidator(
      'param',
      z.object({
        username: z.string(),
        project_slug: z.string(),
        analysis_slug: z.string(),
        medium: z.enum(['organic', 'social']),
        source: z.enum([
          'all',
          'aol',
          'ask',
          'baidu',
          'bing',
          'facebook',
          'google',
          'google+',
          'linkedin',
          'naver',
          'pinterest',
          'reddit',
          'tumblr',
          'twitter',
          'yahoo',
          'yandex',
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/links/percentiles',
    sValidator(
      'param',
      z.object({ username: z.string(), project_slug: z.string(), analysis_slug: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/pagerank/lost',
    sValidator(
      'param',
      z.object({ username: z.string(), project_slug: z.string(), analysis_slug: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/sitemaps/report',
    sValidator(
      'param',
      z.object({ username: z.string(), project_slug: z.string(), analysis_slug: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/sitemaps/samples/out_of_config',
    sValidator(
      'param',
      z.object({ username: z.string(), project_slug: z.string(), analysis_slug: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/sitemaps/samples/sitemap_only',
    sValidator(
      'param',
      z.object({ username: z.string(), project_slug: z.string(), analysis_slug: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/top_domains/domains',
    sValidator(
      'param',
      z.object({ username: z.string(), project_slug: z.string(), analysis_slug: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/top_domains/subdomains',
    sValidator(
      'param',
      z.object({ username: z.string(), project_slug: z.string(), analysis_slug: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analyses/:username/:project_slug/:analysis_slug/urls',
    sValidator(
      'param',
      z.object({ username: z.string(), project_slug: z.string(), analysis_slug: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        area: z
          .enum(['current', 'disappeared', 'new', 'search_engines_orphans'])
          .default('current')
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', UrlsQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analyses/:username/:project_slug/:analysis_slug/urls/aggs',
    sValidator(
      'param',
      z.object({ username: z.string(), project_slug: z.string(), analysis_slug: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        area: z
          .enum(['current', 'disappeared', 'new', 'search_engines_orphans'])
          .default('current')
          .exactOptional(),
      }),
    ),
    sValidator('json', UrlsAggsQueriesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/urls/datamodel',
    sValidator(
      'param',
      z.object({ username: z.string(), project_slug: z.string(), analysis_slug: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        area: z
          .enum(['current', 'disappeared', 'new', 'search_engines_orphans'])
          .default('current')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/urls/export',
    sValidator(
      'param',
      z.object({ username: z.string(), project_slug: z.string(), analysis_slug: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analyses/:username/:project_slug/:analysis_slug/urls/export',
    sValidator(
      'param',
      z.object({ username: z.string(), project_slug: z.string(), analysis_slug: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        area: z
          .enum(['current', 'disappeared', 'new', 'search_engines_orphans'])
          .default('current')
          .exactOptional(),
      }),
    ),
    sValidator('json', UrlsQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/urls/export/:url_export_id',
    sValidator(
      'param',
      z.object({
        username: z.string(),
        project_slug: z.string(),
        analysis_slug: z.string(),
        url_export_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analyses/:username/:project_slug/:analysis_slug/urls/suggested_filters',
    sValidator(
      'param',
      z.object({ username: z.string(), project_slug: z.string(), analysis_slug: z.string() }),
    ),
    sValidator(
      'query',
      z.object({ area: z.enum(['current', 'new']).default('current').exactOptional() }),
    ),
    sValidator('json', UrlsAggsQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/urls/:url',
    sValidator(
      'param',
      z.object({
        username: z.string(),
        project_slug: z.string(),
        analysis_slug: z.string(),
        url: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
