import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: {
            'application/json': {
              schema: resolver(z.object({ data: AnimeFullSchema.exactOptional() })),
            },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
          content: {
            'application/json': {
              schema: resolver(z.object({ data: AnimeSchema.exactOptional() })),
            },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        page: z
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
    '/anime/:id/episodes/:episode',
    describeRoute({
      tags: ['anime'],
      operationId: 'getAnimeEpisodeById',
      responses: {
        '200': {
          description: 'Returns a single anime episode resource',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: AnimeEpisodeSchema.exactOptional() })),
            },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        episode: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        page: z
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ filter: z.enum(['all', 'episode', 'other']).exactOptional() })),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        page: z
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        page: z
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        preliminary: z.stringbool().exactOptional(),
        spoilers: z.stringbool().exactOptional(),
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
              schema: resolver(z.object({ data: z.array(RelationSchema).exactOptional() })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        unapproved: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        q: z.string().exactOptional(),
        type: AnimeSearchQueryTypeSchema.exactOptional(),
        score: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        min_score: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        max_score: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        status: AnimeSearchQueryStatusSchema.exactOptional(),
        rating: AnimeSearchQueryRatingSchema.exactOptional(),
        sfw: z.stringbool().exactOptional(),
        genres: z.string().exactOptional(),
        genres_exclude: z.string().exactOptional(),
        order_by: AnimeSearchQueryOrderbySchema.exactOptional(),
        sort: SearchQuerySortSchema.exactOptional(),
        letter: z.string().exactOptional(),
        producers: z.string().exactOptional(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
