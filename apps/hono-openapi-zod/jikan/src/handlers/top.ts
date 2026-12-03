import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        type: AnimeSearchQueryTypeSchema.exactOptional(),
        filter: TopAnimeFilterSchema.exactOptional(),
        rating: AnimeSearchQueryRatingSchema.exactOptional(),
        sfw: z.stringbool().exactOptional(),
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
      z.object({
        type: MangaSearchQueryTypeSchema.exactOptional(),
        filter: TopMangaFilterSchema.exactOptional(),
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
      z.object({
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
      z.object({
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
                z.object({
                  data: z
                    .intersection(
                      z.object({
                        data: z
                          .array(
                            z.union([
                              z.intersection(
                                z.intersection(
                                  z.object({ user: UserMetaSchema.exactOptional() }),
                                  z.object({ anime: AnimeMetaSchema.exactOptional() }),
                                ),
                                AnimeReviewSchema,
                              ),
                              z.intersection(
                                z.intersection(
                                  z.object({ user: UserMetaSchema.exactOptional() }),
                                  z.object({ manga: MangaMetaSchema.exactOptional() }),
                                ),
                                MangaReviewSchema,
                              ),
                            ]),
                          )
                          .exactOptional(),
                      }),
                      PaginationSchema,
                    )
                    .exactOptional(),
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        type: TopReviewsTypeEnumSchema.exactOptional(),
        preliminary: z.stringbool().exactOptional(),
        spoilers: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
