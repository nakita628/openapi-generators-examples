import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  UserAnimeListStatusFilterSchema,
  UsersSearchQueryGenderSchema,
  UserMangaListStatusFilterSchema,
  UsersSearchSchema,
  UserFriendsSchema,
  UserClubsSchema,
  PaginationSchema,
  UserMetaSchema,
  UserByIdSchema,
  AnimeMetaSchema,
  MangaMetaSchema,
  ExternalLinksSchema,
  UserAboutSchema,
  UserFavoritesSchema,
  UserProfileFullSchema,
  UserHistorySchema,
  UserUpdatesSchema,
  UserProfileSchema,
  UserStatisticsSchema,
  RecommendationsSchema,
  MangaReviewSchema,
  AnimeReviewSchema,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    describeRoute({
      tags: ['users'],
      operationId: 'getUsersSearch',
      responses: {
        '200': {
          description: 'Returns search results for users',
          content: { 'application/json': { schema: resolver(UsersSearchSchema) } },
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
        q: z.string().exactOptional(),
        gender: UsersSearchQueryGenderSchema.exactOptional(),
        location: z.string().exactOptional(),
        maxAge: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        minAge: z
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
    '/users/userbyid/:id',
    describeRoute({
      tags: ['users'],
      operationId: 'getUserById',
      responses: {
        '200': {
          description: 'Returns username by ID search',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: UserByIdSchema.exactOptional() })),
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
    '/users/:username/full',
    describeRoute({
      tags: ['users'],
      operationId: 'getUserFullProfile',
      responses: {
        '200': {
          description: 'Returns complete user resource data',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: UserProfileFullSchema.exactOptional() })),
            },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator('param', z.object({ username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:username',
    describeRoute({
      tags: ['users'],
      operationId: 'getUserProfile',
      responses: {
        '200': {
          description: 'Returns user profile',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: UserProfileSchema.exactOptional() })),
            },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator('param', z.object({ username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:username/statistics',
    describeRoute({
      tags: ['users'],
      operationId: 'getUserStatistics',
      responses: {
        '200': {
          description: 'Returns user statistics',
          content: { 'application/json': { schema: resolver(UserStatisticsSchema) } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator('param', z.object({ username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:username/favorites',
    describeRoute({
      tags: ['users'],
      operationId: 'getUserFavorites',
      responses: {
        '200': {
          description: 'Returns user favorites',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: UserFavoritesSchema.exactOptional() })),
            },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator('param', z.object({ username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:username/userupdates',
    describeRoute({
      tags: ['users'],
      operationId: 'getUserUpdates',
      responses: {
        '200': {
          description: 'Returns user updates',
          content: { 'application/json': { schema: resolver(UserUpdatesSchema) } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator('param', z.object({ username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:username/about',
    describeRoute({
      tags: ['users'],
      operationId: 'getUserAbout',
      responses: {
        '200': {
          description: 'Returns user about in raw HTML',
          content: { 'application/json': { schema: resolver(UserAboutSchema) } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator('param', z.object({ username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:username/history',
    describeRoute({
      tags: ['users'],
      operationId: 'getUserHistory',
      responses: {
        '200': {
          description: 'Returns user history (past 30 days)',
          content: { 'application/json': { schema: resolver(UserHistorySchema) } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator('param', z.object({ username: z.string() })),
    validator('query', z.object({ type: z.enum(['anime', 'manga']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:username/friends',
    describeRoute({
      tags: ['users'],
      operationId: 'getUserFriends',
      responses: {
        '200': {
          description: 'Returns user friends',
          content: { 'application/json': { schema: resolver(UserFriendsSchema) } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator('param', z.object({ username: z.string() })),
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
    '/users/:username/animelist',
    describeRoute({
      tags: ['users'],
      description:
        "User Anime lists have been discontinued since May 1st, 2022. <a href='https://docs.google.com/document/d/1-6H-agSnqa8Mfmw802UYfGQrceIEnAaEh4uCXAPiX5A'>Read more</a>",
      operationId: 'getUserAnimelist',
      responses: {
        '200': {
          description: 'Returns user anime list',
          content: { 'application/json': { schema: {} } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
      deprecated: true,
    }),
    validator('param', z.object({ username: z.string() })),
    validator('query', z.object({ status: UserAnimeListStatusFilterSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:username/mangalist',
    describeRoute({
      tags: ['users'],
      description:
        "User Manga lists have been discontinued since May 1st, 2022. <a href='https://docs.google.com/document/d/1-6H-agSnqa8Mfmw802UYfGQrceIEnAaEh4uCXAPiX5A'>Read more</a>",
      operationId: 'getUserMangaList',
      responses: {
        '200': {
          description: 'Returns user manga list',
          content: { 'application/json': { schema: {} } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
      deprecated: true,
    }),
    validator('param', z.object({ username: z.string() })),
    validator('query', z.object({ status: UserMangaListStatusFilterSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:username/reviews',
    describeRoute({
      tags: ['users'],
      operationId: 'getUserReviews',
      responses: {
        '200': {
          description: 'Returns user reviews',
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
    validator('param', z.object({ username: z.string() })),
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
    '/users/:username/recommendations',
    describeRoute({
      tags: ['users'],
      operationId: 'getUserRecommendations',
      responses: {
        '200': {
          description: 'Returns Recent Anime Recommendations',
          content: { 'application/json': { schema: resolver(RecommendationsSchema) } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator('param', z.object({ username: z.string() })),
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
    '/users/:username/clubs',
    describeRoute({
      tags: ['users'],
      operationId: 'getUserClubs',
      responses: {
        '200': {
          description: 'Returns user clubs',
          content: { 'application/json': { schema: resolver(UserClubsSchema) } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator('param', z.object({ username: z.string() })),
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
    '/users/:username/external',
    describeRoute({
      tags: ['users'],
      operationId: 'getUserExternal',
      responses: {
        '200': {
          description: "Returns user's external links",
          content: { 'application/json': { schema: resolver(ExternalLinksSchema) } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator('param', z.object({ username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
