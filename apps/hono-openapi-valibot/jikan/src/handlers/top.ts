import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          type: AnimeSearchQueryTypeSchema,
          filter: TopAnimeFilterSchema,
          rating: AnimeSearchQueryRatingSchema,
          sfw: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          type: MangaSearchQueryTypeSchema,
          filter: TopMangaFilterSchema,
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
                v.partial(
                  v.object({
                    data: v.intersect([
                      v.partial(
                        v.object({
                          data: v.array(
                            v.union([
                              v.intersect([
                                v.partial(v.object({ user: UserMetaSchema })),
                                v.partial(v.object({ anime: AnimeMetaSchema })),
                                AnimeReviewSchema,
                              ]),
                              v.intersect([
                                v.partial(v.object({ user: UserMetaSchema })),
                                v.partial(v.object({ manga: MangaMetaSchema })),
                                MangaReviewSchema,
                              ]),
                            ]),
                          ),
                        }),
                      ),
                      PaginationSchema,
                    ]),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          type: TopReviewsTypeEnumSchema,
          preliminary: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          spoilers: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
