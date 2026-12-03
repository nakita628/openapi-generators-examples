import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { UrlsAggsQueriesSchema, UrlsAggsQuerySchema, UrlsQuerySchema } from '../components'

export const analysesHandler = new Hono()
  .get(
    '/analyses/:username/:project_slug',
    tbValidator('param', Type.Object({ username: Type.String(), project_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug',
    tbValidator(
      'param',
      Type.Object({
        username: Type.String(),
        project_slug: Type.String(),
        analysis_slug: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/crawl_statistics',
    tbValidator(
      'param',
      Type.Object({
        username: Type.String(),
        project_slug: Type.String(),
        analysis_slug: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/crawl_statistics/time',
    tbValidator(
      'param',
      Type.Object({
        username: Type.String(),
        project_slug: Type.String(),
        analysis_slug: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        frequency: Type.Union([Type.Literal('1mn'), Type.Literal('5mn'), Type.Literal('60mn')]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/crawl_statistics/urls/:list_type',
    tbValidator(
      'param',
      Type.Object({
        username: Type.String(),
        project_slug: Type.String(),
        analysis_slug: Type.String(),
        list_type: Type.Union([Type.Literal('crawled'), Type.Literal('errors')]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/ganalytics/orphan_urls/:medium/:source',
    tbValidator(
      'param',
      Type.Object({
        username: Type.String(),
        project_slug: Type.String(),
        analysis_slug: Type.String(),
        medium: Type.Union([Type.Literal('organic'), Type.Literal('social')]),
        source: Type.Union([
          Type.Literal('all'),
          Type.Literal('aol'),
          Type.Literal('ask'),
          Type.Literal('baidu'),
          Type.Literal('bing'),
          Type.Literal('facebook'),
          Type.Literal('google'),
          Type.Literal('google+'),
          Type.Literal('linkedin'),
          Type.Literal('naver'),
          Type.Literal('pinterest'),
          Type.Literal('reddit'),
          Type.Literal('tumblr'),
          Type.Literal('twitter'),
          Type.Literal('yahoo'),
          Type.Literal('yandex'),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/links/percentiles',
    tbValidator(
      'param',
      Type.Object({
        username: Type.String(),
        project_slug: Type.String(),
        analysis_slug: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/pagerank/lost',
    tbValidator(
      'param',
      Type.Object({
        username: Type.String(),
        project_slug: Type.String(),
        analysis_slug: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/sitemaps/report',
    tbValidator(
      'param',
      Type.Object({
        username: Type.String(),
        project_slug: Type.String(),
        analysis_slug: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/sitemaps/samples/out_of_config',
    tbValidator(
      'param',
      Type.Object({
        username: Type.String(),
        project_slug: Type.String(),
        analysis_slug: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/sitemaps/samples/sitemap_only',
    tbValidator(
      'param',
      Type.Object({
        username: Type.String(),
        project_slug: Type.String(),
        analysis_slug: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/top_domains/domains',
    tbValidator(
      'param',
      Type.Object({
        username: Type.String(),
        project_slug: Type.String(),
        analysis_slug: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/top_domains/subdomains',
    tbValidator(
      'param',
      Type.Object({
        username: Type.String(),
        project_slug: Type.String(),
        analysis_slug: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analyses/:username/:project_slug/:analysis_slug/urls',
    tbValidator(
      'param',
      Type.Object({
        username: Type.String(),
        project_slug: Type.String(),
        analysis_slug: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        area: Type.Optional(
          Type.Union(
            [
              Type.Literal('current'),
              Type.Literal('disappeared'),
              Type.Literal('new'),
              Type.Literal('search_engines_orphans'),
            ],
            { default: 'current' },
          ),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('json', UrlsQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analyses/:username/:project_slug/:analysis_slug/urls/aggs',
    tbValidator(
      'param',
      Type.Object({
        username: Type.String(),
        project_slug: Type.String(),
        analysis_slug: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        area: Type.Optional(
          Type.Union(
            [
              Type.Literal('current'),
              Type.Literal('disappeared'),
              Type.Literal('new'),
              Type.Literal('search_engines_orphans'),
            ],
            { default: 'current' },
          ),
        ),
      }),
    ),
    tbValidator('json', UrlsAggsQueriesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/urls/datamodel',
    tbValidator(
      'param',
      Type.Object({
        username: Type.String(),
        project_slug: Type.String(),
        analysis_slug: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        area: Type.Optional(
          Type.Union(
            [
              Type.Literal('current'),
              Type.Literal('disappeared'),
              Type.Literal('new'),
              Type.Literal('search_engines_orphans'),
            ],
            { default: 'current' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/urls/export',
    tbValidator(
      'param',
      Type.Object({
        username: Type.String(),
        project_slug: Type.String(),
        analysis_slug: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analyses/:username/:project_slug/:analysis_slug/urls/export',
    tbValidator(
      'param',
      Type.Object({
        username: Type.String(),
        project_slug: Type.String(),
        analysis_slug: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        area: Type.Optional(
          Type.Union(
            [
              Type.Literal('current'),
              Type.Literal('disappeared'),
              Type.Literal('new'),
              Type.Literal('search_engines_orphans'),
            ],
            { default: 'current' },
          ),
        ),
      }),
    ),
    tbValidator('json', UrlsQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/urls/export/:url_export_id',
    tbValidator(
      'param',
      Type.Object({
        username: Type.String(),
        project_slug: Type.String(),
        analysis_slug: Type.String(),
        url_export_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analyses/:username/:project_slug/:analysis_slug/urls/suggested_filters',
    tbValidator(
      'param',
      Type.Object({
        username: Type.String(),
        project_slug: Type.String(),
        analysis_slug: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        area: Type.Optional(
          Type.Union([Type.Literal('current'), Type.Literal('new')], { default: 'current' }),
        ),
      }),
    ),
    tbValidator('json', UrlsAggsQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/urls/:url',
    tbValidator(
      'param',
      Type.Object({
        username: Type.String(),
        project_slug: Type.String(),
        analysis_slug: Type.String(),
        url: Type.String(),
      }),
    ),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
