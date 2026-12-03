import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AnimeSearchQueryRatingSchema,
  AnimeSearchQueryTypeSchema,
  MangaSearchQueryTypeSchema,
  TopAnimeFilterSchema,
  TopMangaFilterSchema,
  TopReviewsTypeEnumSchema,
  AnimeSearchSchema,
  CharactersSearchSchema,
  PaginationSchema,
  UserMetaSchema,
  AnimeMetaSchema,
  MangaMetaSchema,
  MangaSearchSchema,
  PeopleSearchSchema,
  MangaReviewSchema,
  AnimeReviewSchema,
} from '../components'

export const topHandler = new Hono()
  .get(
    '/top/anime',
    describeRoute({
      tags: ['top'],
      operationId: 'getTopAnime',
      responses: {
        '200': {
          description: 'Returns top anime',
          content: { 'application/json': { schema: resolver(AnimeSearchSchema) } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'query',
      type({
        'type?': AnimeSearchQueryTypeSchema,
        'filter?': TopAnimeFilterSchema,
        'rating?': AnimeSearchQueryRatingSchema,
        'sfw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/top/manga',
    describeRoute({
      tags: ['top'],
      operationId: 'getTopManga',
      responses: {
        '200': {
          description: 'Returns top manga',
          content: { 'application/json': { schema: resolver(MangaSearchSchema) } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'query',
      type({
        'type?': MangaSearchQueryTypeSchema,
        'filter?': TopMangaFilterSchema,
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/top/people',
    describeRoute({
      tags: ['top'],
      operationId: 'getTopPeople',
      responses: {
        '200': {
          description: 'Returns top people',
          content: { 'application/json': { schema: resolver(PeopleSearchSchema) } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/top/characters',
    describeRoute({
      tags: ['top'],
      operationId: 'getTopCharacters',
      responses: {
        '200': {
          description: 'Returns top characters',
          content: { 'application/json': { schema: resolver(CharactersSearchSchema) } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/top/reviews',
    describeRoute({
      tags: ['top'],
      operationId: 'getTopReviews',
      responses: {
        '200': {
          description: 'Returns top reviews',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'data?': type(
                    type({
                      'data?': type(
                        type(
                          type(
                            type(type({ 'user?': UserMetaSchema })).and(
                              type({ 'anime?': AnimeMetaSchema }),
                            ),
                          ).and(AnimeReviewSchema),
                        ).or(
                          type(
                            type(type({ 'user?': UserMetaSchema })).and(
                              type({ 'manga?': MangaMetaSchema }),
                            ),
                          ).and(MangaReviewSchema),
                        ),
                      ).array(),
                    }),
                  ).and(PaginationSchema),
                }),
              ),
            },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'type?': TopReviewsTypeEnumSchema,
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
