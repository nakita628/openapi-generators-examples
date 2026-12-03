import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(GameSchema),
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
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          search: v.string(),
          search_precise: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          search_exact: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          parent_platforms: v.string(),
          platforms: v.string(),
          stores: v.string(),
          developers: v.string(),
          publishers: v.string(),
          genres: v.string(),
          tags: v.string(),
          creators: v.string(),
          dates: v.string(),
          updated: v.string(),
          platforms_count: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          metacritic: v.string(),
          exclude_collection: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          exclude_additions: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          exclude_parents: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          exclude_game_series: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          exclude_stores: v.string(),
          ordering: v.string(),
        }),
      ),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(GameSchema),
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
    validator('param', v.object({ game_pk: v.string() })),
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
          page_size: v.pipe(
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
    '/games/:game_pk/development-team',
    describeRoute({
      description: '',
      operationId: 'games_development-team_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(GamePersonListSchema),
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
    validator('param', v.object({ game_pk: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          ordering: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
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
    '/games/:game_pk/game-series',
    describeRoute({
      description: '',
      operationId: 'games_game-series_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(GameSchema),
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
    validator('param', v.object({ game_pk: v.string() })),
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
          page_size: v.pipe(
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
    '/games/:game_pk/parent-games',
    describeRoute({
      description: '',
      operationId: 'games_parent-games_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(GameSchema),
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
    validator('param', v.object({ game_pk: v.string() })),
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
          page_size: v.pipe(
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
    '/games/:game_pk/screenshots',
    describeRoute({
      description: '',
      operationId: 'games_screenshots_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(ScreenShotSchema),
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
    validator('param', v.object({ game_pk: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          ordering: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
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
    '/games/:game_pk/stores',
    describeRoute({
      description: '',
      operationId: 'games_stores_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(GameStoreFullSchema),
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
    validator('param', v.object({ game_pk: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          ordering: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
