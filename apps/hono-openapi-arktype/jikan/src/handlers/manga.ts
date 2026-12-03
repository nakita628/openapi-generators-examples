import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: { 'application/json': { schema: resolver(type({ 'data?': MangaFullSchema })) } },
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
    '/manga/:id',
    describeRoute({
      tags: ['manga'],
      operationId: 'getMangaById',
      responses: {
        '200': {
          description: 'Returns pictures related to the entry',
          content: { 'application/json': { schema: resolver(type({ 'data?': MangaSchema })) } },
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
    '/manga/:id/relations',
    describeRoute({
      tags: ['manga'],
      operationId: 'getMangaRelations',
      responses: {
        '200': {
          description: 'Returns manga relations',
          content: {
            'application/json': {
              schema: resolver(type({ 'data?': type(RelationSchema).array() })),
            },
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
        'type?': MangaSearchQueryTypeSchema,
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
        'status?': MangaSearchQueryStatusSchema,
        'sfw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'genres?': 'string',
        'genres_exclude?': 'string',
        'order_by?': MangaSearchQueryOrderbySchema,
        'sort?': SearchQuerySortSchema,
        'letter?': 'string',
        'magazines?': 'string',
        'start_date?': 'string',
        'end_date?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
