import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { '*/*': { schema: resolver(v.array(PodcastCategorySchema)) } },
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
          content: { '*/*': { schema: resolver(v.array(CountrySchema)) } },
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
      v.object({
        file_logo: v.file(),
        podcast: v.pipe(
          v.object({
            author: v.optional(v.string()),
            block: v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            categories: v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
              v.check((input) => new Set(input).size === input.length),
            ),
            copyright: v.optional(v.string()),
            country: v.optional(v.string()),
            description: v.string(),
            explicit: v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            image: v.optional(v.string()),
            key: v.optional(v.string()),
            keywords: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
                v.check((input) => new Set(input).size === input.length),
              ),
            ),
            language: v.string(),
            link: v.optional(v.string()),
            ownerEmail: v.optional(v.string()),
            ownerName: v.optional(v.string()),
            showType: v.optional(v.string()),
            subtitle: v.optional(v.string()),
            summary: v.string(),
            title: v.string(),
          }),
          v.description('Podcast model'),
        ),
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
          content: { '*/*': { schema: resolver(v.array(LanguageSchema)) } },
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
    validator('param', v.object({ podcastKey: v.string() })),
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
    validator('param', v.object({ podcastKey: v.string() })),
    validator(
      'form',
      v.object({
        file_logo: v.optional(v.file()),
        podcast: v.pipe(
          v.object({
            author: v.optional(v.string()),
            block: v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            categories: v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
              v.check((input) => new Set(input).size === input.length),
            ),
            copyright: v.optional(v.string()),
            country: v.optional(v.string()),
            description: v.string(),
            explicit: v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            image: v.optional(v.string()),
            key: v.optional(v.string()),
            keywords: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
                v.check((input) => new Set(input).size === input.length),
              ),
            ),
            language: v.string(),
            link: v.optional(v.string()),
            ownerEmail: v.optional(v.string()),
            ownerName: v.optional(v.string()),
            showType: v.optional(v.string()),
            subtitle: v.optional(v.string()),
            summary: v.string(),
            title: v.string(),
          }),
          v.description('Podcast model'),
        ),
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
    validator('param', v.object({ podcastKey: v.string() })),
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
    validator('param', v.object({ podcastKey: v.string() })),
    validator(
      'query',
      v.object({ limit: v.optional(v.string(), '10'), offset: v.optional(v.string(), '0') }),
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
    validator('param', v.object({ podcastKey: v.string() })),
    validator(
      'form',
      v.object({
        episode: v.pipe(
          v.object({
            author: v.optional(v.string()),
            block: v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            description: v.string(),
            duration: v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            episode: v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            episodeType: v.optional(v.string()),
            explicit: v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            fileUrl: v.optional(v.string()),
            image: v.optional(v.string()),
            key: v.optional(v.string()),
            link: v.optional(v.string()),
            publishDate: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            season: v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            size: v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            subtitle: v.optional(v.string()),
            summary: v.string(),
            tags: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
                v.check((input) => new Set(input).size === input.length),
              ),
            ),
            title: v.string(),
          }),
          v.description('PodcastEpisode model'),
        ),
        file_logo: v.file(),
        file_media: v.file(),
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
    validator('param', v.object({ podcastKey: v.string(), episodeKey: v.string() })),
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
    validator('param', v.object({ podcastKey: v.string(), episodeKey: v.string() })),
    validator(
      'form',
      v.object({
        episode: v.pipe(
          v.object({
            author: v.optional(v.string()),
            block: v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            description: v.string(),
            duration: v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            episode: v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            episodeType: v.optional(v.string()),
            explicit: v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            fileUrl: v.optional(v.string()),
            image: v.optional(v.string()),
            key: v.optional(v.string()),
            link: v.optional(v.string()),
            publishDate: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            season: v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            size: v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            subtitle: v.optional(v.string()),
            summary: v.string(),
            tags: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
                v.check((input) => new Set(input).size === input.length),
              ),
            ),
            title: v.string(),
          }),
          v.description('PodcastEpisode model'),
        ),
        file_logo: v.optional(v.file()),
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
    validator('param', v.object({ podcastKey: v.string(), episodeKey: v.string() })),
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
          content: { '*/*': { schema: resolver(v.array(CountrySchema)) } },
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
          content: { '*/*': { schema: resolver(v.array(StationGenreSchema)) } },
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
          content: { '*/*': { schema: resolver(v.array(LanguageSchema)) } },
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
      v.object({ page: v.optional(v.string(), '1'), hitsPerPage: v.optional(v.string(), '10') }),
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
