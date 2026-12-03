import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const _3Handler = new Hono()
  .get('/3/authentication', (c) => { throw new Error('Not implemented') })
  .get(
    '/3/account/:account_id',
    sValidator(
      'param',
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('query', z.object({ session_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/3/account/:account_id/favorite',
    sValidator(
      'param',
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('query', z.object({ session_id: z.string().exactOptional() })),
    sValidator('json', z.object({ RAW_BODY: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/3/account/:account_id/watchlist',
    sValidator(
      'param',
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('query', z.object({ session_id: z.string().exactOptional() })),
    sValidator('json', z.object({ RAW_BODY: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/account/:account_id/favorite/movies',
    sValidator(
      'param',
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        session_id: z.string().exactOptional(),
        sort_by: z
          .enum(['created_at.asc', 'created_at.desc'])
          .default('created_at.asc')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/account/:account_id/favorite/tv',
    sValidator(
      'param',
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        session_id: z.string().exactOptional(),
        sort_by: z
          .enum(['created_at.asc', 'created_at.desc'])
          .default('created_at.asc')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/account/:account_id/lists',
    sValidator(
      'param',
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        session_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/account/:account_id/rated/movies',
    sValidator(
      'param',
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        session_id: z.string().exactOptional(),
        sort_by: z
          .enum(['created_at.asc', 'created_at.desc'])
          .default('created_at.asc')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/account/:account_id/rated/tv',
    sValidator(
      'param',
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        session_id: z.string().exactOptional(),
        sort_by: z
          .enum(['created_at.asc', 'created_at.desc'])
          .default('created_at.asc')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/account/:account_id/rated/tv/episodes',
    sValidator(
      'param',
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        session_id: z.string().exactOptional(),
        sort_by: z
          .enum(['created_at.asc', 'created_at.desc'])
          .default('created_at.asc')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/account/:account_id/watchlist/movies',
    sValidator(
      'param',
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        session_id: z.string().exactOptional(),
        sort_by: z
          .enum(['created_at.asc', 'created_at.desc'])
          .default('created_at.asc')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/account/:account_id/watchlist/tv',
    sValidator(
      'param',
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        session_id: z.string().exactOptional(),
        sort_by: z
          .enum(['created_at.asc', 'created_at.desc'])
          .default('created_at.asc')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/3/authentication/guest_session/new', (c) => { throw new Error('Not implemented') })
  .get('/3/authentication/token/new', (c) => { throw new Error('Not implemented') })
  .post(
    '/3/authentication/session/new',
    sValidator('json', z.object({ RAW_BODY: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/3/authentication/session/convert/4',
    sValidator('json', z.object({ RAW_BODY: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/3/authentication/token/validate_with_login',
    sValidator('json', z.object({ RAW_BODY: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/3/authentication/session',
    sValidator('json', z.object({ RAW_BODY: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/3/certification/movie/list', (c) => { throw new Error('Not implemented') })
  .get('/3/certification/tv/list', (c) => { throw new Error('Not implemented') })
  .get(
    '/3/movie/changes',
    sValidator(
      'query',
      z.object({
        end_date: z.iso.date().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        start_date: z.iso.date().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/person/changes',
    sValidator(
      'query',
      z.object({
        end_date: z.iso.date().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        start_date: z.iso.date().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/tv/changes',
    sValidator(
      'query',
      z.object({
        end_date: z.iso.date().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        start_date: z.iso.date().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/collection/:collection_id',
    sValidator(
      'param',
      z.object({
        collection_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('query', z.object({ language: z.string().default('en-US').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/collection/:collection_id/images',
    sValidator(
      'param',
      z.object({
        collection_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        include_image_language: z.string().exactOptional(),
        language: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/collection/:collection_id/translations',
    sValidator(
      'param',
      z.object({
        collection_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/company/:company_id',
    sValidator(
      'param',
      z.object({
        company_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/company/:company_id/alternative_names',
    sValidator(
      'param',
      z.object({
        company_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/company/:company_id/images',
    sValidator(
      'param',
      z.object({
        company_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/3/configuration', (c) => { throw new Error('Not implemented') })
  .get(
    '/3/configuration/countries',
    sValidator('query', z.object({ language: z.string().default('en-US').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/3/configuration/jobs', (c) => { throw new Error('Not implemented') })
  .get('/3/configuration/languages', (c) => { throw new Error('Not implemented') })
  .get('/3/configuration/primary_translations', (c) => { throw new Error('Not implemented') })
  .get('/3/configuration/timezones', (c) => { throw new Error('Not implemented') })
  .get(
    '/3/credit/:credit_id',
    sValidator('param', z.object({ credit_id: z.string() })),
    sValidator('query', z.object({ language: z.string().default('en-US').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/discover/movie',
    sValidator(
      'query',
      z.object({
        certification: z.string().exactOptional(),
        'certification.gte': z.string().exactOptional(),
        'certification.lte': z.string().exactOptional(),
        certification_country: z.string().exactOptional(),
        include_adult: z.stringbool().default(false).exactOptional(),
        include_video: z.stringbool().default(false).exactOptional(),
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        primary_release_year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        'primary_release_date.gte': z.iso.date().exactOptional(),
        'primary_release_date.lte': z.iso.date().exactOptional(),
        region: z.string().exactOptional(),
        'release_date.gte': z.iso.date().exactOptional(),
        'release_date.lte': z.iso.date().exactOptional(),
        sort_by: z
          .enum([
            'original_title.asc',
            'original_title.desc',
            'popularity.asc',
            'popularity.desc',
            'revenue.asc',
            'revenue.desc',
            'primary_release_date.asc',
            'title.asc',
            'title.desc',
            'primary_release_date.desc',
            'vote_average.asc',
            'vote_average.desc',
            'vote_count.asc',
            'vote_count.desc',
          ])
          .default('popularity.desc')
          .exactOptional(),
        'vote_average.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        'vote_average.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        'vote_count.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        'vote_count.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        watch_region: z.string().exactOptional(),
        with_cast: z.string().exactOptional(),
        with_companies: z.string().exactOptional(),
        with_crew: z.string().exactOptional(),
        with_genres: z.string().exactOptional(),
        with_keywords: z.string().exactOptional(),
        with_origin_country: z.string().exactOptional(),
        with_original_language: z.string().exactOptional(),
        with_people: z.string().exactOptional(),
        with_release_type: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        'with_runtime.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        'with_runtime.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        with_watch_monetization_types: z.string().exactOptional(),
        with_watch_providers: z.string().exactOptional(),
        without_companies: z.string().exactOptional(),
        without_genres: z.string().exactOptional(),
        without_keywords: z.string().exactOptional(),
        without_watch_providers: z.string().exactOptional(),
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/discover/tv',
    sValidator(
      'query',
      z.object({
        'air_date.gte': z.iso.date().exactOptional(),
        'air_date.lte': z.iso.date().exactOptional(),
        first_air_date_year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        'first_air_date.gte': z.iso.date().exactOptional(),
        'first_air_date.lte': z.iso.date().exactOptional(),
        include_adult: z.stringbool().default(false).exactOptional(),
        include_null_first_air_dates: z.stringbool().default(false).exactOptional(),
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        screened_theatrically: z.stringbool().exactOptional(),
        sort_by: z
          .enum([
            'first_air_date.asc',
            'first_air_date.desc',
            'name.asc',
            'name.desc',
            'original_name.asc',
            'original_name.desc',
            'popularity.asc',
            'popularity.desc',
            'vote_average.asc',
            'vote_average.desc',
            'vote_count.asc',
            'vote_count.desc',
          ])
          .default('popularity.desc')
          .exactOptional(),
        timezone: z.string().exactOptional(),
        'vote_average.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        'vote_average.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        'vote_count.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        'vote_count.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        watch_region: z.string().exactOptional(),
        with_companies: z.string().exactOptional(),
        with_genres: z.string().exactOptional(),
        with_keywords: z.string().exactOptional(),
        with_networks: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        with_origin_country: z.string().exactOptional(),
        with_original_language: z.string().exactOptional(),
        'with_runtime.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        'with_runtime.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        with_status: z.string().exactOptional(),
        with_watch_monetization_types: z.string().exactOptional(),
        with_watch_providers: z.string().exactOptional(),
        without_companies: z.string().exactOptional(),
        without_genres: z.string().exactOptional(),
        without_keywords: z.string().exactOptional(),
        without_watch_providers: z.string().exactOptional(),
        with_type: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/find/:external_id',
    sValidator('param', z.object({ external_id: z.string() })),
    sValidator(
      'query',
      z.object({
        external_source: z.enum([
          'imdb_id',
          'facebook_id',
          'instagram_id',
          'tvdb_id',
          'tiktok_id',
          'twitter_id',
          'wikidata_id',
          'youtube_id',
        ]),
        language: z.string().default('en-US').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/genre/movie/list',
    sValidator('query', z.object({ language: z.string().default('en').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/genre/tv/list',
    sValidator('query', z.object({ language: z.string().default('en').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/guest_session/:guest_session_id/rated/movies',
    sValidator('param', z.object({ guest_session_id: z.string() })),
    sValidator(
      'query',
      z.object({
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        sort_by: z
          .enum(['created_at.asc', 'created_at.desc'])
          .default('created_at.asc')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/guest_session/:guest_session_id/rated/tv',
    sValidator('param', z.object({ guest_session_id: z.string() })),
    sValidator(
      'query',
      z.object({
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        sort_by: z
          .enum(['created_at.asc', 'created_at.desc'])
          .default('created_at.asc')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/guest_session/:guest_session_id/rated/tv/episodes',
    sValidator('param', z.object({ guest_session_id: z.string() })),
    sValidator(
      'query',
      z.object({
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        sort_by: z
          .enum(['created_at.asc', 'created_at.desc'])
          .default('created_at.asc')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/keyword/:keyword_id',
    sValidator(
      'param',
      z.object({
        keyword_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/keyword/:keyword_id/movies',
    sValidator('param', z.object({ keyword_id: z.string() })),
    sValidator(
      'query',
      z.object({
        include_adult: z.stringbool().default(false).exactOptional(),
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/3/list/:list_id/add_item',
    sValidator(
      'param',
      z.object({
        list_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('query', z.object({ session_id: z.string() })),
    sValidator('json', z.object({ RAW_BODY: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/list/:list_id/item_status',
    sValidator(
      'param',
      z.object({
        list_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        language: z.string().default('en-US').exactOptional(),
        movie_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/3/list/:list_id/clear',
    sValidator(
      'param',
      z.object({
        list_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({ session_id: z.string(), confirm: z.stringbool().default(false) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/3/list',
    sValidator('query', z.object({ session_id: z.string() })),
    sValidator('json', z.object({ RAW_BODY: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/list/:list_id',
    sValidator(
      'param',
      z.object({
        list_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/3/list/:list_id',
    sValidator(
      'param',
      z.object({
        list_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('query', z.object({ session_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/3/list/:list_id/remove_item',
    sValidator(
      'param',
      z.object({
        list_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('query', z.object({ session_id: z.string() })),
    sValidator('json', z.object({ RAW_BODY: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/movie/now_playing',
    sValidator(
      'query',
      z.object({
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        region: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/movie/popular',
    sValidator(
      'query',
      z.object({
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        region: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/movie/top_rated',
    sValidator(
      'query',
      z.object({
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        region: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/movie/upcoming',
    sValidator(
      'query',
      z.object({
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        region: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/movie/:movie_id',
    sValidator(
      'param',
      z.object({
        movie_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        append_to_response: z.string().exactOptional(),
        language: z.string().default('en-US').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/movie/:movie_id/account_states',
    sValidator(
      'param',
      z.object({
        movie_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        session_id: z.string().exactOptional(),
        guest_session_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/movie/:movie_id/alternative_titles',
    sValidator(
      'param',
      z.object({
        movie_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('query', z.object({ country: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/movie/:movie_id/changes',
    sValidator(
      'param',
      z.object({
        movie_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        end_date: z.iso.date().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        start_date: z.iso.date().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/movie/:movie_id/credits',
    sValidator(
      'param',
      z.object({
        movie_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('query', z.object({ language: z.string().default('en-US').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/movie/:movie_id/external_ids',
    sValidator(
      'param',
      z.object({
        movie_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/movie/:movie_id/images',
    sValidator(
      'param',
      z.object({
        movie_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        include_image_language: z.string().exactOptional(),
        language: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/movie/:movie_id/keywords',
    sValidator('param', z.object({ movie_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/3/movie/latest', (c) => { throw new Error('Not implemented') })
  .get(
    '/3/movie/:movie_id/lists',
    sValidator(
      'param',
      z.object({
        movie_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/movie/:movie_id/recommendations',
    sValidator(
      'param',
      z.object({
        movie_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/movie/:movie_id/release_dates',
    sValidator(
      'param',
      z.object({
        movie_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/movie/:movie_id/reviews',
    sValidator(
      'param',
      z.object({
        movie_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/movie/:movie_id/similar',
    sValidator(
      'param',
      z.object({
        movie_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/movie/:movie_id/translations',
    sValidator(
      'param',
      z.object({
        movie_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/movie/:movie_id/videos',
    sValidator(
      'param',
      z.object({
        movie_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('query', z.object({ language: z.string().default('en-US').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/movie/:movie_id/watch/providers',
    sValidator(
      'param',
      z.object({
        movie_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/3/movie/:movie_id/rating',
    sValidator(
      'param',
      z.object({
        movie_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        guest_session_id: z.string().exactOptional(),
        session_id: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'content-type': z.string().default('application/json;charset=utf-8') }),
    ),
    sValidator('json', z.object({ RAW_BODY: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/3/movie/:movie_id/rating',
    sValidator(
      'param',
      z.object({
        movie_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        guest_session_id: z.string().exactOptional(),
        session_id: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json;charset=utf-8').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/network/:network_id',
    sValidator(
      'param',
      z.object({
        network_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/network/:network_id/alternative_names',
    sValidator(
      'param',
      z.object({
        network_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/network/:network_id/images',
    sValidator(
      'param',
      z.object({
        network_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/person/popular',
    sValidator(
      'query',
      z.object({
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/person/:person_id',
    sValidator(
      'param',
      z.object({
        person_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        append_to_response: z.string().exactOptional(),
        language: z.string().default('en-US').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/person/:person_id/changes',
    sValidator(
      'param',
      z.object({
        person_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        end_date: z.iso.date().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        start_date: z.iso.date().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/person/:person_id/combined_credits',
    sValidator('param', z.object({ person_id: z.string() })),
    sValidator('query', z.object({ language: z.string().default('en-US').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/person/:person_id/external_ids',
    sValidator(
      'param',
      z.object({
        person_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/person/:person_id/images',
    sValidator(
      'param',
      z.object({
        person_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/3/person/latest', (c) => { throw new Error('Not implemented') })
  .get(
    '/3/person/:person_id/movie_credits',
    sValidator(
      'param',
      z.object({
        person_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('query', z.object({ language: z.string().default('en-US').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/person/:person_id/tv_credits',
    sValidator(
      'param',
      z.object({
        person_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('query', z.object({ language: z.string().default('en-US').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/person/:person_id/tagged_images',
    sValidator(
      'param',
      z.object({
        person_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/person/:person_id/translations',
    sValidator(
      'param',
      z.object({
        person_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/3/review/:review_id', sValidator('param', z.object({ review_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/3/search/collection',
    sValidator(
      'query',
      z.object({
        query: z.string(),
        include_adult: z.stringbool().default(false).exactOptional(),
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        region: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/search/company',
    sValidator(
      'query',
      z.object({
        query: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/search/keyword',
    sValidator(
      'query',
      z.object({
        query: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/search/movie',
    sValidator(
      'query',
      z.object({
        query: z.string(),
        include_adult: z.stringbool().default(false).exactOptional(),
        language: z.string().default('en-US').exactOptional(),
        primary_release_year: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        region: z.string().exactOptional(),
        year: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/search/multi',
    sValidator(
      'query',
      z.object({
        query: z.string(),
        include_adult: z.stringbool().default(false).exactOptional(),
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/search/person',
    sValidator(
      'query',
      z.object({
        query: z.string(),
        include_adult: z.stringbool().default(false).exactOptional(),
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/search/tv',
    sValidator(
      'query',
      z.object({
        query: z.string(),
        first_air_date_year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        include_adult: z.stringbool().default(false).exactOptional(),
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/trending/all/:time_window',
    sValidator('param', z.object({ time_window: z.enum(['day', 'week']).default('day') })),
    sValidator('query', z.object({ language: z.string().default('en-US').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/trending/movie/:time_window',
    sValidator('param', z.object({ time_window: z.enum(['day', 'week']).default('day') })),
    sValidator('query', z.object({ language: z.string().default('en-US').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/trending/person/:time_window',
    sValidator('param', z.object({ time_window: z.enum(['day', 'week']).default('day') })),
    sValidator('query', z.object({ language: z.string().default('en-US').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/trending/tv/:time_window',
    sValidator('param', z.object({ time_window: z.enum(['day', 'week']).default('day') })),
    sValidator('query', z.object({ language: z.string().default('en-US').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/tv/airing_today',
    sValidator(
      'query',
      z.object({
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        timezone: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/tv/on_the_air',
    sValidator(
      'query',
      z.object({
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        timezone: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/tv/popular',
    sValidator(
      'query',
      z.object({
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/tv/top_rated',
    sValidator(
      'query',
      z.object({
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/tv/:series_id',
    sValidator(
      'param',
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        append_to_response: z.string().exactOptional(),
        language: z.string().default('en-US').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/tv/:series_id/account_states',
    sValidator(
      'param',
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        session_id: z.string().exactOptional(),
        guest_session_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/tv/:series_id/aggregate_credits',
    sValidator(
      'param',
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('query', z.object({ language: z.string().default('en-US').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/tv/:series_id/alternative_titles',
    sValidator(
      'param',
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/tv/:series_id/changes',
    sValidator(
      'param',
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        end_date: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        start_date: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/tv/:series_id/content_ratings',
    sValidator(
      'param',
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/tv/:series_id/credits',
    sValidator(
      'param',
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('query', z.object({ language: z.string().default('en-US').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/tv/:series_id/episode_groups',
    sValidator(
      'param',
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/tv/:series_id/external_ids',
    sValidator(
      'param',
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/tv/:series_id/images',
    sValidator(
      'param',
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        include_image_language: z.string().exactOptional(),
        language: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/tv/:series_id/keywords',
    sValidator(
      'param',
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/3/tv/latest', (c) => { throw new Error('Not implemented') })
  .get(
    '/3/tv/:series_id/lists',
    sValidator(
      'param',
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/tv/:series_id/recommendations',
    sValidator(
      'param',
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/tv/:series_id/reviews',
    sValidator(
      'param',
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/tv/:series_id/screened_theatrically',
    sValidator(
      'param',
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/tv/:series_id/similar',
    sValidator('param', z.object({ series_id: z.string() })),
    sValidator(
      'query',
      z.object({
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/tv/:series_id/translations',
    sValidator(
      'param',
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/tv/:series_id/videos',
    sValidator(
      'param',
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        include_video_language: z.string().exactOptional(),
        language: z.string().default('en-US').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/tv/:series_id/watch/providers',
    sValidator(
      'param',
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/3/tv/:series_id/rating',
    sValidator(
      'param',
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        guest_session_id: z.string().exactOptional(),
        session_id: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'content-type': z.string().default('application/json;charset=utf-8') }),
    ),
    sValidator('json', z.object({ RAW_BODY: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/3/tv/:series_id/rating',
    sValidator(
      'param',
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        guest_session_id: z.string().exactOptional(),
        session_id: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json;charset=utf-8').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/tv/:series_id/season/:season_number',
    sValidator(
      'param',
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        season_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        append_to_response: z.string().exactOptional(),
        language: z.string().default('en-US').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/tv/:series_id/season/:season_number/account_states',
    sValidator(
      'param',
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        season_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        session_id: z.string().exactOptional(),
        guest_session_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/tv/:series_id/season/:season_number/aggregate_credits',
    sValidator(
      'param',
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        season_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('query', z.object({ language: z.string().default('en-US').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/tv/season/:season_id/changes',
    sValidator(
      'param',
      z.object({
        season_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        end_date: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        start_date: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/tv/:series_id/season/:season_number/credits',
    sValidator(
      'param',
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        season_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('query', z.object({ language: z.string().default('en-US').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/tv/:series_id/season/:season_number/external_ids',
    sValidator(
      'param',
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        season_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/tv/:series_id/season/:season_number/images',
    sValidator(
      'param',
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        season_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        include_image_language: z.string().exactOptional(),
        language: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/tv/:series_id/season/:season_number/translations',
    sValidator(
      'param',
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        season_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/tv/:series_id/season/:season_number/videos',
    sValidator(
      'param',
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        season_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        include_video_language: z.string().exactOptional(),
        language: z.string().default('en-US').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/tv/:series_id/season/:season_number/watch/providers',
    sValidator(
      'param',
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        season_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('query', z.object({ language: z.string().default('en-US').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/tv/:series_id/season/:season_number/episode/:episode_number',
    sValidator(
      'param',
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        season_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        episode_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        append_to_response: z.string().exactOptional(),
        language: z.string().default('en-US').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/tv/:series_id/season/:season_number/episode/:episode_number/account_states',
    sValidator(
      'param',
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        season_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        episode_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        session_id: z.string().exactOptional(),
        guest_session_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/tv/episode/:episode_id/changes',
    sValidator(
      'param',
      z.object({
        episode_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/tv/:series_id/season/:season_number/episode/:episode_number/credits',
    sValidator(
      'param',
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        season_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        episode_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('query', z.object({ language: z.string().default('en-US').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/tv/:series_id/season/:season_number/episode/:episode_number/external_ids',
    sValidator(
      'param',
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        season_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        episode_number: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/tv/:series_id/season/:season_number/episode/:episode_number/images',
    sValidator(
      'param',
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        season_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        episode_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        include_image_language: z.string().exactOptional(),
        language: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/tv/:series_id/season/:season_number/episode/:episode_number/translations',
    sValidator(
      'param',
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        season_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        episode_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/tv/:series_id/season/:season_number/episode/:episode_number/videos',
    sValidator(
      'param',
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        season_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        episode_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        include_video_language: z.string().exactOptional(),
        language: z.string().default('en-US').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/3/tv/:series_id/season/:season_number/episode/:episode_number/rating',
    sValidator(
      'param',
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        season_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        episode_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        guest_session_id: z.string().exactOptional(),
        session_id: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'content-type': z.string().default('application/json;charset=utf-8') }),
    ),
    sValidator('json', z.object({ RAW_BODY: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/3/tv/:series_id/season/:season_number/episode/:episode_number/rating',
    sValidator(
      'param',
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        season_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        episode_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        guest_session_id: z.string().exactOptional(),
        session_id: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json;charset=utf-8').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/tv/episode_group/:tv_episode_group_id',
    sValidator('param', z.object({ tv_episode_group_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/watch/providers/regions',
    sValidator('query', z.object({ language: z.string().default('en-US').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/watch/providers/movie',
    sValidator(
      'query',
      z.object({
        language: z.string().default('en-US').exactOptional(),
        watch_region: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/3/watch/providers/tv',
    sValidator(
      'query',
      z.object({
        language: z.string().default('en-US').exactOptional(),
        watch_region: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
