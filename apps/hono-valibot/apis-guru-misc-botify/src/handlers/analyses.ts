import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { UrlsAggsQueriesSchema, UrlsAggsQuerySchema, UrlsQuerySchema } from '../components'

export const analysesHandler = new Hono()
  .get(
    '/analyses/:username/:project_slug',
    sValidator('param', v.object({ username: v.string(), project_slug: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug',
    sValidator(
      'param',
      v.object({ username: v.string(), project_slug: v.string(), analysis_slug: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/crawl_statistics',
    sValidator(
      'param',
      v.object({ username: v.string(), project_slug: v.string(), analysis_slug: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/crawl_statistics/time',
    sValidator(
      'param',
      v.object({ username: v.string(), project_slug: v.string(), analysis_slug: v.string() }),
    ),
    sValidator(
      'query',
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        frequency: v.picklist(['1mn', '5mn', '60mn']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/crawl_statistics/urls/:list_type',
    sValidator(
      'param',
      v.object({
        username: v.string(),
        project_slug: v.string(),
        analysis_slug: v.string(),
        list_type: v.picklist(['crawled', 'errors']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/ganalytics/orphan_urls/:medium/:source',
    sValidator(
      'param',
      v.object({
        username: v.string(),
        project_slug: v.string(),
        analysis_slug: v.string(),
        medium: v.picklist(['organic', 'social']),
        source: v.picklist([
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
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/links/percentiles',
    sValidator(
      'param',
      v.object({ username: v.string(), project_slug: v.string(), analysis_slug: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/pagerank/lost',
    sValidator(
      'param',
      v.object({ username: v.string(), project_slug: v.string(), analysis_slug: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/sitemaps/report',
    sValidator(
      'param',
      v.object({ username: v.string(), project_slug: v.string(), analysis_slug: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/sitemaps/samples/out_of_config',
    sValidator(
      'param',
      v.object({ username: v.string(), project_slug: v.string(), analysis_slug: v.string() }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/sitemaps/samples/sitemap_only',
    sValidator(
      'param',
      v.object({ username: v.string(), project_slug: v.string(), analysis_slug: v.string() }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/top_domains/domains',
    sValidator(
      'param',
      v.object({ username: v.string(), project_slug: v.string(), analysis_slug: v.string() }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/top_domains/subdomains',
    sValidator(
      'param',
      v.object({ username: v.string(), project_slug: v.string(), analysis_slug: v.string() }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analyses/:username/:project_slug/:analysis_slug/urls',
    sValidator(
      'param',
      v.object({ username: v.string(), project_slug: v.string(), analysis_slug: v.string() }),
    ),
    sValidator(
      'query',
      v.object({
        area: v.optional(
          v.picklist(['current', 'disappeared', 'new', 'search_engines_orphans']),
          'current',
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    ),
    sValidator('json', UrlsQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analyses/:username/:project_slug/:analysis_slug/urls/aggs',
    sValidator(
      'param',
      v.object({ username: v.string(), project_slug: v.string(), analysis_slug: v.string() }),
    ),
    sValidator(
      'query',
      v.object({
        area: v.optional(
          v.picklist(['current', 'disappeared', 'new', 'search_engines_orphans']),
          'current',
        ),
      }),
    ),
    sValidator('json', UrlsAggsQueriesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/urls/datamodel',
    sValidator(
      'param',
      v.object({ username: v.string(), project_slug: v.string(), analysis_slug: v.string() }),
    ),
    sValidator(
      'query',
      v.object({
        area: v.optional(
          v.picklist(['current', 'disappeared', 'new', 'search_engines_orphans']),
          'current',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/urls/export',
    sValidator(
      'param',
      v.object({ username: v.string(), project_slug: v.string(), analysis_slug: v.string() }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analyses/:username/:project_slug/:analysis_slug/urls/export',
    sValidator(
      'param',
      v.object({ username: v.string(), project_slug: v.string(), analysis_slug: v.string() }),
    ),
    sValidator(
      'query',
      v.object({
        area: v.optional(
          v.picklist(['current', 'disappeared', 'new', 'search_engines_orphans']),
          'current',
        ),
      }),
    ),
    sValidator('json', UrlsQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/urls/export/:url_export_id',
    sValidator(
      'param',
      v.object({
        username: v.string(),
        project_slug: v.string(),
        analysis_slug: v.string(),
        url_export_id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analyses/:username/:project_slug/:analysis_slug/urls/suggested_filters',
    sValidator(
      'param',
      v.object({ username: v.string(), project_slug: v.string(), analysis_slug: v.string() }),
    ),
    sValidator('query', v.object({ area: v.optional(v.picklist(['current', 'new']), 'current') })),
    sValidator('json', UrlsAggsQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/urls/:url',
    sValidator(
      'param',
      v.object({
        username: v.string(),
        project_slug: v.string(),
        analysis_slug: v.string(),
        url: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
