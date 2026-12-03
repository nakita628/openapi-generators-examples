import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  MangaSearchQueryOrderbySchema,
  MangaSearchQueryStatusSchema,
  MangaSearchQueryTypeSchema,
  SearchQuerySortSchema,
  MangaNewsSchema,
  MangaPicturesSchema,
  RelationSchema,
  ExternalLinksSchema,
  ForumSchema,
  MangaCharactersSchema,
  MangaSearchSchema,
  MangaFullSchema,
  MangaSchema,
  MangaStatisticsSchema,
  MoreinfoSchema,
  EntryRecommendationsSchema,
  MangaReviewsSchema,
  MangaUserupdatesSchema,
} from '../components'

export const mangaHandler = new Hono()
  .get(
    '/manga/:id/full',
    describeRoute({
      tags: ['manga'],
      operationId: 'getMangaFullById',
      responses: {
        '200': {
          description: 'Returns complete manga resource data',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: MangaFullSchema.exactOptional() })),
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
    '/manga/:id',
    describeRoute({
      tags: ['manga'],
      operationId: 'getMangaById',
      responses: {
        '200': {
          description: 'Returns pictures related to the entry',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: MangaSchema.exactOptional() })),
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
    '/manga/:id/characters',
    describeRoute({
      tags: ['manga'],
      operationId: 'getMangaCharacters',
      responses: {
        '200': {
          description: 'Returns manga characters resource',
          content: { 'application/json': { schema: resolver(MangaCharactersSchema) } },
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
    '/manga/:id/news',
    describeRoute({
      tags: ['manga'],
      operationId: 'getMangaNews',
      responses: {
        '200': {
          description: 'Returns a list of manga news topics',
          content: { 'application/json': { schema: resolver(MangaNewsSchema) } },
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
    '/manga/:id/forum',
    describeRoute({
      tags: ['manga'],
      operationId: 'getMangaTopics',
      responses: {
        '200': {
          description: 'Returns a list of manga forum topics',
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
    '/manga/:id/pictures',
    describeRoute({
      tags: ['manga'],
      operationId: 'getMangaPictures',
      responses: {
        '200': {
          description: 'Returns a list of manga pictures',
          content: { 'application/json': { schema: resolver(MangaPicturesSchema) } },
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
    '/manga/:id/statistics',
    describeRoute({
      tags: ['manga'],
      operationId: 'getMangaStatistics',
      responses: {
        '200': {
          description: 'Returns anime statistics',
          content: { 'application/json': { schema: resolver(MangaStatisticsSchema) } },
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
    '/manga/:id/moreinfo',
    describeRoute({
      tags: ['manga'],
      operationId: 'getMangaMoreInfo',
      responses: {
        '200': {
          description: 'Returns manga moreinfo',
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
    '/manga/:id/recommendations',
    describeRoute({
      tags: ['manga'],
      operationId: 'getMangaRecommendations',
      responses: {
        '200': {
          description: 'Returns manga recommendations',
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
    '/manga/:id/userupdates',
    describeRoute({
      tags: ['manga'],
      operationId: 'getMangaUserUpdates',
      responses: {
        '200': {
          description: 'Returns manga user updates',
          content: { 'application/json': { schema: resolver(MangaUserupdatesSchema) } },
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
    '/manga/:id/reviews',
    describeRoute({
      tags: ['manga'],
      operationId: 'getMangaReviews',
      responses: {
        '200': {
          description: 'Returns manga reviews',
          content: { 'application/json': { schema: resolver(MangaReviewsSchema) } },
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
    '/manga/:id/relations',
    describeRoute({
      tags: ['manga'],
      operationId: 'getMangaRelations',
      responses: {
        '200': {
          description: 'Returns manga relations',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: z.array(RelationSchema).exactOptional() })),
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
    '/manga/:id/external',
    describeRoute({
      tags: ['manga'],
      operationId: 'getMangaExternal',
      responses: {
        '200': {
          description: 'Returns manga external links',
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
    '/manga',
    describeRoute({
      tags: ['manga'],
      operationId: 'getMangaSearch',
      responses: {
        '200': {
          description: 'Returns search results for manga',
          content: { 'application/json': { schema: resolver(MangaSearchSchema) } },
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
        type: MangaSearchQueryTypeSchema.exactOptional(),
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
        status: MangaSearchQueryStatusSchema.exactOptional(),
        sfw: z.stringbool().exactOptional(),
        genres: z.string().exactOptional(),
        genres_exclude: z.string().exactOptional(),
        order_by: MangaSearchQueryOrderbySchema.exactOptional(),
        sort: SearchQuerySortSchema.exactOptional(),
        letter: z.string().exactOptional(),
        magazines: z.string().exactOptional(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
