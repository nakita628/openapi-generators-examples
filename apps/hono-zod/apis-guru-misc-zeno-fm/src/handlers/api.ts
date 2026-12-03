import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PodcastSearchParamsSchema, StationSearchParamsSchema } from '../components'

export const apiHandler = new Hono()
  .get('/api/v2/podcasts/categories', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/podcasts/countries', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/podcasts/create',
    sValidator(
      'form',
      z.object({
        file_logo: z.file(),
        podcast: z
          .object({
            author: z.string().exactOptional(),
            block: z.stringbool().exactOptional(),
            categories: z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()).refine((val) => new Set(val).size === val.length),
            ),
            copyright: z.string().exactOptional(),
            country: z.string().exactOptional(),
            description: z.string(),
            explicit: z.stringbool().exactOptional(),
            image: z.string().exactOptional(),
            key: z.string().exactOptional(),
            keywords: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()).refine((val) => new Set(val).size === val.length),
              )
              .exactOptional(),
            language: z.string(),
            link: z.string().exactOptional(),
            ownerEmail: z.string().exactOptional(),
            ownerName: z.string().exactOptional(),
            showType: z.string().exactOptional(),
            subtitle: z.string().exactOptional(),
            summary: z.string(),
            title: z.string(),
          })
          .meta({ description: 'Podcast model' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/podcasts/languages', (c) => { throw new Error('Not implemented') })
  .post('/api/v2/podcasts/search', sValidator('json', PodcastSearchParamsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/podcasts/:podcastKey',
    sValidator('param', z.object({ podcastKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/podcasts/:podcastKey',
    sValidator('param', z.object({ podcastKey: z.string() })),
    sValidator(
      'form',
      z.object({
        file_logo: z.file().exactOptional(),
        podcast: z
          .object({
            author: z.string().exactOptional(),
            block: z.stringbool().exactOptional(),
            categories: z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()).refine((val) => new Set(val).size === val.length),
            ),
            copyright: z.string().exactOptional(),
            country: z.string().exactOptional(),
            description: z.string(),
            explicit: z.stringbool().exactOptional(),
            image: z.string().exactOptional(),
            key: z.string().exactOptional(),
            keywords: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()).refine((val) => new Set(val).size === val.length),
              )
              .exactOptional(),
            language: z.string(),
            link: z.string().exactOptional(),
            ownerEmail: z.string().exactOptional(),
            ownerName: z.string().exactOptional(),
            showType: z.string().exactOptional(),
            subtitle: z.string().exactOptional(),
            summary: z.string(),
            title: z.string(),
          })
          .meta({ description: 'Podcast model' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/podcasts/:podcastKey',
    sValidator('param', z.object({ podcastKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/podcasts/:podcastKey/episodes',
    sValidator('param', z.object({ podcastKey: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z.string().default('10').exactOptional(),
        offset: z.string().default('0').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/podcasts/:podcastKey/episodes/create',
    sValidator('param', z.object({ podcastKey: z.string() })),
    sValidator(
      'form',
      z.object({
        episode: z
          .object({
            author: z.string().exactOptional(),
            block: z.stringbool().exactOptional(),
            description: z.string(),
            duration: z.coerce.bigint().pipe(z.int64()).exactOptional(),
            episode: z.coerce.bigint().pipe(z.int64()).exactOptional(),
            episodeType: z.string().exactOptional(),
            explicit: z.stringbool().exactOptional(),
            fileUrl: z.string().exactOptional(),
            image: z.string().exactOptional(),
            key: z.string().exactOptional(),
            link: z.string().exactOptional(),
            publishDate: z.iso.datetime({ offset: true }),
            season: z.coerce.bigint().pipe(z.int64()).exactOptional(),
            size: z.coerce.bigint().pipe(z.int64()).exactOptional(),
            subtitle: z.string().exactOptional(),
            summary: z.string(),
            tags: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()).refine((val) => new Set(val).size === val.length),
              )
              .exactOptional(),
            title: z.string(),
          })
          .meta({ description: 'PodcastEpisode model' }),
        file_logo: z.file(),
        file_media: z.file(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/podcasts/:podcastKey/episodes/:episodeKey',
    sValidator('param', z.object({ podcastKey: z.string(), episodeKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/podcasts/:podcastKey/episodes/:episodeKey',
    sValidator('param', z.object({ podcastKey: z.string(), episodeKey: z.string() })),
    sValidator(
      'form',
      z.object({
        episode: z
          .object({
            author: z.string().exactOptional(),
            block: z.stringbool().exactOptional(),
            description: z.string(),
            duration: z.coerce.bigint().pipe(z.int64()).exactOptional(),
            episode: z.coerce.bigint().pipe(z.int64()).exactOptional(),
            episodeType: z.string().exactOptional(),
            explicit: z.stringbool().exactOptional(),
            fileUrl: z.string().exactOptional(),
            image: z.string().exactOptional(),
            key: z.string().exactOptional(),
            link: z.string().exactOptional(),
            publishDate: z.iso.datetime({ offset: true }),
            season: z.coerce.bigint().pipe(z.int64()).exactOptional(),
            size: z.coerce.bigint().pipe(z.int64()).exactOptional(),
            subtitle: z.string().exactOptional(),
            summary: z.string(),
            tags: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()).refine((val) => new Set(val).size === val.length),
              )
              .exactOptional(),
            title: z.string(),
          })
          .meta({ description: 'PodcastEpisode model' }),
        file_logo: z.file().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/podcasts/:podcastKey/episodes/:episodeKey',
    sValidator('param', z.object({ podcastKey: z.string(), episodeKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/stations/countries', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/stations/genres', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/stations/languages', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/stations/list',
    sValidator(
      'query',
      z.object({
        page: z.string().default('1').exactOptional(),
        hitsPerPage: z.string().default('10').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/stations/search', sValidator('json', StationSearchParamsSchema), (c) => { throw new Error('Not implemented') })
