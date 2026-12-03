import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: { '*/*': { schema: resolver(type(PodcastCategorySchema).array()) } },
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
          content: { '*/*': { schema: resolver(type(CountrySchema).array()) } },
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
      type({
        file_logo: 'File',
        podcast: type({
          'author?': 'string',
          'block?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          categories: type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          ),
          'copyright?': 'string',
          'country?': 'string',
          description: 'string',
          'explicit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'image?': 'string',
          'key?': 'string',
          'keywords?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          ),
          language: 'string',
          'link?': 'string',
          'ownerEmail?': 'string',
          'ownerName?': 'string',
          'showType?': 'string',
          'subtitle?': 'string',
          summary: 'string',
          title: 'string',
        }).describe('Podcast model'),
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
          content: { '*/*': { schema: resolver(type(LanguageSchema).array()) } },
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
    validator('param', type({ podcastKey: 'string' })),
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
    validator('param', type({ podcastKey: 'string' })),
    validator(
      'form',
      type({
        'file_logo?': 'File',
        podcast: type({
          'author?': 'string',
          'block?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          categories: type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          ),
          'copyright?': 'string',
          'country?': 'string',
          description: 'string',
          'explicit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'image?': 'string',
          'key?': 'string',
          'keywords?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          ),
          language: 'string',
          'link?': 'string',
          'ownerEmail?': 'string',
          'ownerName?': 'string',
          'showType?': 'string',
          'subtitle?': 'string',
          summary: 'string',
          title: 'string',
        }).describe('Podcast model'),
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
    validator('param', type({ podcastKey: 'string' })),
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
    validator('param', type({ podcastKey: 'string' })),
    validator('query', type({ 'limit?': 'string', 'offset?': 'string' })),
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
    validator('param', type({ podcastKey: 'string' })),
    validator(
      'form',
      type({
        episode: type({
          'author?': 'string',
          'block?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          description: 'string',
          'duration?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          'episode?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          'episodeType?': 'string',
          'explicit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'fileUrl?': 'string',
          'image?': 'string',
          'key?': 'string',
          'link?': 'string',
          publishDate: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'season?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          'size?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          'subtitle?': 'string',
          summary: 'string',
          'tags?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          ),
          title: 'string',
        }).describe('PodcastEpisode model'),
        file_logo: 'File',
        file_media: 'File',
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
    validator('param', type({ podcastKey: 'string', episodeKey: 'string' })),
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
    validator('param', type({ podcastKey: 'string', episodeKey: 'string' })),
    validator(
      'form',
      type({
        episode: type({
          'author?': 'string',
          'block?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          description: 'string',
          'duration?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          'episode?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          'episodeType?': 'string',
          'explicit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'fileUrl?': 'string',
          'image?': 'string',
          'key?': 'string',
          'link?': 'string',
          publishDate: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'season?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          'size?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          'subtitle?': 'string',
          summary: 'string',
          'tags?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          ),
          title: 'string',
        }).describe('PodcastEpisode model'),
        'file_logo?': 'File',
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
    validator('param', type({ podcastKey: 'string', episodeKey: 'string' })),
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
          content: { '*/*': { schema: resolver(type(CountrySchema).array()) } },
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
          content: { '*/*': { schema: resolver(type(StationGenreSchema).array()) } },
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
          content: { '*/*': { schema: resolver(type(LanguageSchema).array()) } },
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
    validator('query', type({ 'page?': 'string', 'hitsPerPage?': 'string' })),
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
