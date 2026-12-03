import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CountrySchema,
  LanguageSchema,
  PodcastSchema,
  PodcastCategorySchema,
  PodcastEpisodeSchema,
  PodcastEpisodeListSchema,
  PodcastSearchParamsSchema,
  PodcastSearchResultsSchema,
  StationGenreSchema,
  StationListSchema,
  StationSearchParamsSchema,
  StationSearchResultsSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v2/podcasts/categories',
    describeRoute({
      description:
        'Get the list of Categories that can be used to filter podcasts in the search podcasts request',
      operationId: 'getPodcastCategories',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.array(PodcastCategorySchema)) } },
          description: 'OK',
        },
      },
      tags: ['API-v2'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/podcasts/countries',
    describeRoute({
      description:
        'Get the list of Countries that can be used to filter podcasts in the search podcasts request',
      operationId: 'getPodcastCountries',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.array(CountrySchema)) } },
          description: 'OK',
        },
      },
      tags: ['API-v2'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/podcasts/create',
    describeRoute({
      description: 'Create podcast',
      operationId: 'createPodcast',
      responses: {
        '200': { content: { '*/*': { schema: resolver(PodcastSchema) } }, description: 'OK' },
      },
      tags: ['API-v2'],
    }),
    validator(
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
  .get(
    '/api/v2/podcasts/languages',
    describeRoute({
      description:
        'Get the list of Languages that can be used to filter podcasts in the search podcasts request',
      operationId: 'getPodcastLanguages',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.array(LanguageSchema)) } },
          description: 'OK',
        },
      },
      tags: ['API-v2'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/podcasts/search',
    describeRoute({
      description: 'Search podcasts',
      operationId: 'searchPodcasts',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(PodcastSearchResultsSchema) } },
          description: 'OK',
        },
      },
      tags: ['API-v2'],
    }),
    validator('json', PodcastSearchParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/podcasts/:podcastKey',
    describeRoute({
      description: 'Get podcast',
      operationId: 'getPodcast',
      responses: {
        '200': { content: { '*/*': { schema: resolver(PodcastSchema) } }, description: 'OK' },
      },
      tags: ['API-v2'],
    }),
    validator('param', z.object({ podcastKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/podcasts/:podcastKey',
    describeRoute({
      description: 'Update podcast',
      operationId: 'updatePodcast',
      responses: {
        '200': { content: { '*/*': { schema: resolver(PodcastSchema) } }, description: 'OK' },
      },
      tags: ['API-v2'],
    }),
    validator('param', z.object({ podcastKey: z.string() })),
    validator(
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
    describeRoute({
      description: 'Delete podcast',
      operationId: 'deletePodcast',
      responses: { '200': { description: 'OK' } },
      tags: ['API-v2'],
    }),
    validator('param', z.object({ podcastKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/podcasts/:podcastKey/episodes',
    describeRoute({
      description: 'Get podcast episodes',
      operationId: 'getPodcastEpisodes',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(PodcastEpisodeListSchema) } },
          description: 'OK',
        },
      },
      tags: ['API-v2'],
    }),
    validator('param', z.object({ podcastKey: z.string() })),
    validator(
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
    describeRoute({
      description: 'Create podcast episode',
      operationId: 'createPodcastEpisode',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(PodcastEpisodeSchema) } },
          description: 'OK',
        },
      },
      tags: ['API-v2'],
    }),
    validator('param', z.object({ podcastKey: z.string() })),
    validator(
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
    describeRoute({
      description: 'Get podcast episode',
      operationId: 'getPodcastEpisode',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(PodcastEpisodeSchema) } },
          description: 'OK',
        },
      },
      tags: ['API-v2'],
    }),
    validator('param', z.object({ podcastKey: z.string(), episodeKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/podcasts/:podcastKey/episodes/:episodeKey',
    describeRoute({
      description: 'Update podcast episode',
      operationId: 'updatePodcastEpisode',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(PodcastEpisodeSchema) } },
          description: 'OK',
        },
      },
      tags: ['API-v2'],
    }),
    validator('param', z.object({ podcastKey: z.string(), episodeKey: z.string() })),
    validator(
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
    describeRoute({
      description: 'Delete podcast episode',
      operationId: 'deletePodcast_1',
      responses: { '200': { description: 'OK' } },
      tags: ['API-v2'],
    }),
    validator('param', z.object({ podcastKey: z.string(), episodeKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/stations/countries',
    describeRoute({
      description:
        'Get the list of Countries that can be used to filter stations in the search stations request',
      operationId: 'getStationCountries',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.array(CountrySchema)) } },
          description: 'OK',
        },
      },
      tags: ['API-v2'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/stations/genres',
    describeRoute({
      description:
        'Get the list of Genres that can be used to filter stations in the search stations request',
      operationId: 'getStationGenres',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.array(StationGenreSchema)) } },
          description: 'OK',
        },
      },
      tags: ['API-v2'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/stations/languages',
    describeRoute({
      description:
        'Get the list of Languages that can be used to filter stations in the search stations request',
      operationId: 'getStationLanguages',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.array(LanguageSchema)) } },
          description: 'OK',
        },
      },
      tags: ['API-v2'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/stations/list',
    describeRoute({
      description: 'List stations',
      operationId: 'getPartnerAggregatorStations',
      responses: {
        '200': { content: { '*/*': { schema: resolver(StationListSchema) } }, description: 'OK' },
      },
      tags: ['API-v2'],
    }),
    validator(
      'query',
      z.object({
        page: z.string().default('1').exactOptional(),
        hitsPerPage: z.string().default('10').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/stations/search',
    describeRoute({
      description: 'Search stations',
      operationId: 'searchStations',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(StationSearchResultsSchema) } },
          description: 'OK',
        },
      },
      tags: ['API-v2'],
    }),
    validator('json', StationSearchParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
