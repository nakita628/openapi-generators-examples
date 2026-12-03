import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          q: v.string(),
          gender: UsersSearchQueryGenderSchema,
          location: v.string(),
          maxAge: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          minAge: v.pipe(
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
    '/users/userbyid/:id',
    describeRoute({
      tags: ['users'],
      operationId: 'getUserById',
      responses: {
        '200': {
          description: 'Returns username by ID search',
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ data: UserByIdSchema }))) },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
              schema: resolver(v.partial(v.object({ data: UserProfileFullSchema }))),
            },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator('param', v.object({ username: v.string() })),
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
              schema: resolver(v.partial(v.object({ data: UserProfileSchema }))),
            },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator('param', v.object({ username: v.string() })),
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
    validator('param', v.object({ username: v.string() })),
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
              schema: resolver(v.partial(v.object({ data: UserFavoritesSchema }))),
            },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator('param', v.object({ username: v.string() })),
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
    validator('param', v.object({ username: v.string() })),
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
    validator('param', v.object({ username: v.string() })),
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
    validator('param', v.object({ username: v.string() })),
    validator('query', v.partial(v.object({ type: v.picklist(['anime', 'manga']) }))),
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
    validator('param', v.object({ username: v.string() })),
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
        }),
      ),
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
    validator('param', v.object({ username: v.string() })),
    validator('query', v.partial(v.object({ status: UserAnimeListStatusFilterSchema }))),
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
    validator('param', v.object({ username: v.string() })),
    validator('query', v.partial(v.object({ status: UserMangaListStatusFilterSchema }))),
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
    validator('param', v.object({ username: v.string() })),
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
        }),
      ),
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
    validator('param', v.object({ username: v.string() })),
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
        }),
      ),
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
    validator('param', v.object({ username: v.string() })),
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
        }),
      ),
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
    validator('param', v.object({ username: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
