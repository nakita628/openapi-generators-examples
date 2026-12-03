import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const usersHandler = new Hono()
  .get(
    '/users',
    describeRoute({
      tags: ['users'],
      operationId: 'getUsersSearch',
      responses: {
        '200': {
          description: 'Returns search results for users',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UsersSearchSchema)) },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          q: Type.Optional(Type.String()),
          gender: Type.Optional(UsersSearchQueryGenderSchema),
          location: Type.Optional(Type.String()),
          maxAge: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minAge: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(UserByIdSchema) })),
              ),
            },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(UserProfileFullSchema) })),
              ),
            },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(UserProfileSchema) })),
              ),
            },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserStatisticsSchema)) },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(UserFavoritesSchema) })),
              ),
            },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserUpdatesSchema)) },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserAboutSchema)) },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserHistorySchema)) },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(Type.Union([Type.Literal('anime'), Type.Literal('manga')])),
        }),
      ),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserFriendsSchema)) },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ status: Type.Optional(UserAnimeListStatusFilterSchema) })),
    ),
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
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ status: Type.Optional(UserMangaListStatusFilterSchema) })),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(
                      Type.Intersect([
                        Type.Object({
                          data: Type.Optional(
                            Type.Array(
                              Type.Union([
                                Type.Intersect([
                                  Type.Object({ user: Type.Optional(UserMetaSchema) }),
                                  Type.Object({ anime: Type.Optional(AnimeMetaSchema) }),
                                  AnimeReviewSchema,
                                ]),
                                Type.Intersect([
                                  Type.Object({ user: Type.Optional(UserMetaSchema) }),
                                  Type.Object({ manga: Type.Optional(MangaMetaSchema) }),
                                  MangaReviewSchema,
                                ]),
                              ]),
                            ),
                          ),
                        }),
                        PaginationSchema,
                      ]),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RecommendationsSchema)) },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserClubsSchema)) },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ExternalLinksSchema)) },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
