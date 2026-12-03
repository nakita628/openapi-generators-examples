import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  GameSchema,
  GamePersonListSchema,
  GameSingleSchema,
  GameStoreFullSchema,
  MovieSchema,
  ParentAchievementSchema,
  RedditSchema,
  ScreenShotSchema,
  TwitchSchema,
  YoutubeSchema,
} from '../components'

export const gamesHandler = new Hono()
  .get(
    '/games',
    describeRoute({
      description: '',
      operationId: 'games_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(GameSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'Get a list of games.',
      tags: ['games'],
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
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        search_precise: z.stringbool().exactOptional(),
        search_exact: z.stringbool().exactOptional(),
        parent_platforms: z.string().exactOptional(),
        platforms: z.string().exactOptional(),
        stores: z.string().exactOptional(),
        developers: z.string().exactOptional(),
        publishers: z.string().exactOptional(),
        genres: z.string().exactOptional(),
        tags: z.string().exactOptional(),
        creators: z.string().exactOptional(),
        dates: z.string().exactOptional(),
        updated: z.string().exactOptional(),
        platforms_count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        metacritic: z.string().exactOptional(),
        exclude_collection: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        exclude_additions: z.stringbool().exactOptional(),
        exclude_parents: z.stringbool().exactOptional(),
        exclude_game_series: z.stringbool().exactOptional(),
        exclude_stores: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/games/:game_pk/additions',
    describeRoute({
      description: '',
      operationId: 'games_additions_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(GameSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      summary: "Get a list of DLC's for the game, GOTY and other editions, companion apps, etc.",
      tags: ['games'],
    }),
    validator('param', z.object({ game_pk: z.string() })),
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
        page_size: z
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
    '/games/:game_pk/development-team',
    describeRoute({
      description: '',
      operationId: 'games_development-team_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(GamePersonListSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'Get a list of individual creators that were part of the development team.',
      tags: ['games'],
    }),
    validator('param', z.object({ game_pk: z.string() })),
    validator(
      'query',
      z.object({
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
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
    '/games/:game_pk/game-series',
    describeRoute({
      description: '',
      operationId: 'games_game-series_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(GameSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'Get a list of games that are part of the same series.',
      tags: ['games'],
    }),
    validator('param', z.object({ game_pk: z.string() })),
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
        page_size: z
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
    '/games/:game_pk/parent-games',
    describeRoute({
      description: '',
      operationId: 'games_parent-games_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(GameSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      summary: "Get a list of parent games for DLC's and editions.",
      tags: ['games'],
    }),
    validator('param', z.object({ game_pk: z.string() })),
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
        page_size: z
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
    '/games/:game_pk/screenshots',
    describeRoute({
      description: '',
      operationId: 'games_screenshots_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(ScreenShotSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'Get screenshots for the game.',
      tags: ['games'],
    }),
    validator('param', z.object({ game_pk: z.string() })),
    validator(
      'query',
      z.object({
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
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
    '/games/:game_pk/stores',
    describeRoute({
      description: '',
      operationId: 'games_stores_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(GameStoreFullSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'Get links to the stores that sell the game.',
      tags: ['games'],
    }),
    validator('param', z.object({ game_pk: z.string() })),
    validator(
      'query',
      z.object({
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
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
    '/games/:id',
    describeRoute({
      description: '',
      operationId: 'games_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GameSingleSchema) } },
          description: '',
        },
      },
      summary: 'Get details of the game.',
      tags: ['games'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/games/:id/achievements',
    describeRoute({
      description: '',
      operationId: 'games_achievements_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ParentAchievementSchema) } },
          description: '',
        },
      },
      summary: 'Get a list of game achievements.',
      tags: ['games'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/games/:id/movies',
    describeRoute({
      description: '',
      operationId: 'games_movies_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MovieSchema) } },
          description: '',
        },
      },
      summary: 'Get a list of game trailers.',
      tags: ['games'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/games/:id/reddit',
    describeRoute({
      description: '',
      operationId: 'games_reddit_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RedditSchema) } },
          description: '',
        },
      },
      summary: "Get a list of most recent posts from the game's subreddit.",
      tags: ['games'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/games/:id/suggested',
    describeRoute({
      description: '',
      operationId: 'games_suggested_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GameSingleSchema) } },
          description: '',
        },
      },
      summary:
        'Get a list of visually similar games, available only for business and enterprise API users.',
      tags: ['games'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/games/:id/twitch',
    describeRoute({
      description: '',
      operationId: 'games_twitch_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TwitchSchema) } },
          description: '',
        },
      },
      summary:
        'Get streams on Twitch associated with the game, available only for business and enterprise API users.',
      tags: ['games'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/games/:id/youtube',
    describeRoute({
      description: '',
      operationId: 'games_youtube_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(YoutubeSchema) } },
          description: '',
        },
      },
      summary:
        'Get videos from YouTube associated with the game, available only for business and enterprise API users.',
      tags: ['games'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
