import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AnimeSearchQueryOrderbySchema,
  AnimeSearchQueryRatingSchema,
  AnimeSearchQueryStatusSchema,
  AnimeSearchQueryTypeSchema,
  SearchQuerySortSchema,
  AnimeEpisodesSchema,
  AnimeNewsSchema,
  AnimeVideosEpisodesSchema,
  AnimeCharactersSchema,
  AnimeSearchSchema,
  AnimeEpisodeSchema,
  AnimeFullSchema,
  AnimeSchema,
  AnimeStaffSchema,
  AnimeStatisticsSchema,
  AnimeThemesSchema,
  AnimeVideosSchema,
  RelationSchema,
  ExternalLinksSchema,
  ForumSchema,
  MoreinfoSchema,
  PicturesVariantsSchema,
  EntryRecommendationsSchema,
  AnimeReviewsSchema,
  AnimeUserupdatesSchema,
} from '../components'

export const animeHandler = new Hono()
  .get(
    '/anime/:id/full',
    describeRoute({
      tags: ['anime'],
      operationId: 'getAnimeFullById',
      responses: {
        '200': {
          description: 'Returns complete anime resource data',
          content: { 'application/json': { schema: resolver(type({ 'data?': AnimeFullSchema })) } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anime/:id',
    describeRoute({
      tags: ['anime'],
      operationId: 'getAnimeById',
      responses: {
        '200': {
          description: 'Returns anime resource',
          content: { 'application/json': { schema: resolver(type({ 'data?': AnimeSchema })) } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anime/:id/characters',
    describeRoute({
      tags: ['anime'],
      operationId: 'getAnimeCharacters',
      responses: {
        '200': {
          description: 'Returns anime characters resource',
          content: { 'application/json': { schema: resolver(AnimeCharactersSchema) } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anime/:id/staff',
    describeRoute({
      tags: ['anime'],
      operationId: 'getAnimeStaff',
      responses: {
        '200': {
          description: 'Returns anime staff resource',
          content: { 'application/json': { schema: resolver(AnimeStaffSchema) } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anime/:id/episodes',
    describeRoute({
      tags: ['anime'],
      operationId: 'getAnimeEpisodes',
      responses: {
        '200': {
          description: 'Returns a list of anime episodes',
          content: { 'application/json': { schema: resolver(AnimeEpisodesSchema) } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anime/:id/episodes/:episode',
    describeRoute({
      tags: ['anime'],
      operationId: 'getAnimeEpisodeById',
      responses: {
        '200': {
          description: 'Returns a single anime episode resource',
          content: {
            'application/json': { schema: resolver(type({ 'data?': AnimeEpisodeSchema })) },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        episode: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anime/:id/news',
    describeRoute({
      tags: ['anime'],
      operationId: 'getAnimeNews',
      responses: {
        '200': {
          description: 'Returns a list of news articles related to the entry',
          content: { 'application/json': { schema: resolver(AnimeNewsSchema) } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anime/:id/forum',
    describeRoute({
      tags: ['anime'],
      operationId: 'getAnimeForum',
      responses: {
        '200': {
          description: 'Returns a list of forum topics related to the entry',
          content: { 'application/json': { schema: resolver(ForumSchema) } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('query', type({ 'filter?': "'all' | 'episode' | 'other'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anime/:id/videos',
    describeRoute({
      tags: ['anime'],
      operationId: 'getAnimeVideos',
      responses: {
        '200': {
          description: 'Returns videos related to the entry',
          content: { 'application/json': { schema: resolver(AnimeVideosSchema) } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anime/:id/videos/episodes',
    describeRoute({
      tags: ['anime'],
      operationId: 'getAnimeVideosEpisodes',
      responses: {
        '200': {
          description: 'Returns episode videos related to the entry',
          content: { 'application/json': { schema: resolver(AnimeVideosEpisodesSchema) } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anime/:id/pictures',
    describeRoute({
      tags: ['anime'],
      operationId: 'getAnimePictures',
      responses: {
        '200': {
          description: 'Returns pictures related to the entry',
          content: { 'application/json': { schema: resolver(PicturesVariantsSchema) } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anime/:id/statistics',
    describeRoute({
      tags: ['anime'],
      operationId: 'getAnimeStatistics',
      responses: {
        '200': {
          description: 'Returns anime statistics',
          content: { 'application/json': { schema: resolver(AnimeStatisticsSchema) } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anime/:id/moreinfo',
    describeRoute({
      tags: ['anime'],
      operationId: 'getAnimeMoreInfo',
      responses: {
        '200': {
          description: 'Returns anime statistics',
          content: { 'application/json': { schema: resolver(MoreinfoSchema) } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anime/:id/recommendations',
    describeRoute({
      tags: ['anime'],
      operationId: 'getAnimeRecommendations',
      responses: {
        '200': {
          description: 'Returns anime recommendations',
          content: { 'application/json': { schema: resolver(EntryRecommendationsSchema) } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anime/:id/userupdates',
    describeRoute({
      tags: ['anime'],
      operationId: 'getAnimeUserUpdates',
      responses: {
        '200': {
          description:
            'Returns a list of users who have added/updated/removed the entry on their list',
          content: { 'application/json': { schema: resolver(AnimeUserupdatesSchema) } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anime/:id/reviews',
    describeRoute({
      tags: ['anime'],
      operationId: 'getAnimeReviews',
      responses: {
        '200': {
          description: 'Returns anime reviews',
          content: { 'application/json': { schema: resolver(AnimeReviewsSchema) } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'preliminary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'spoilers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anime/:id/relations',
    describeRoute({
      tags: ['anime'],
      operationId: 'getAnimeRelations',
      responses: {
        '200': {
          description: 'Returns anime relations',
          content: {
            'application/json': {
              schema: resolver(type({ 'data?': type(RelationSchema).array() })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anime/:id/themes',
    describeRoute({
      tags: ['anime'],
      operationId: 'getAnimeThemes',
      responses: {
        '200': {
          description: 'Returns anime themes',
          content: { 'application/json': { schema: resolver(AnimeThemesSchema) } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anime/:id/external',
    describeRoute({
      tags: ['anime'],
      operationId: 'getAnimeExternal',
      responses: {
        '200': {
          description: 'Returns anime external links',
          content: { 'application/json': { schema: resolver(ExternalLinksSchema) } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anime/:id/streaming',
    describeRoute({
      tags: ['anime'],
      operationId: 'getAnimeStreaming',
      responses: {
        '200': {
          description: 'Returns anime streaming links',
          content: { 'application/json': { schema: resolver(ExternalLinksSchema) } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anime',
    describeRoute({
      tags: ['anime'],
      operationId: 'getAnimeSearch',
      responses: {
        '200': {
          description: 'Returns search results for anime',
          content: { 'application/json': { schema: resolver(AnimeSearchSchema) } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'query',
      type({
        'unapproved?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'q?': 'string',
        'type?': AnimeSearchQueryTypeSchema,
        'score?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'min_score?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'max_score?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'status?': AnimeSearchQueryStatusSchema,
        'rating?': AnimeSearchQueryRatingSchema,
        'sfw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'genres?': 'string',
        'genres_exclude?': 'string',
        'order_by?': AnimeSearchQueryOrderbySchema,
        'sort?': SearchQuerySortSchema,
        'letter?': 'string',
        'producers?': 'string',
        'start_date?': 'string',
        'end_date?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
