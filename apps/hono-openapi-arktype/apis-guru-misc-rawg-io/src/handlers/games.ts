import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(GameSchema).array(),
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
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'search_precise?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'search_exact?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'parent_platforms?': 'string',
        'platforms?': 'string',
        'stores?': 'string',
        'developers?': 'string',
        'publishers?': 'string',
        'genres?': 'string',
        'tags?': 'string',
        'creators?': 'string',
        'dates?': 'string',
        'updated?': 'string',
        'platforms_count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'metacritic?': 'string',
        'exclude_collection?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'exclude_additions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'exclude_parents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'exclude_game_series?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'exclude_stores?': 'string',
        'ordering?': 'string',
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(GameSchema).array(),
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
    validator('param', type({ game_pk: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(GamePersonListSchema).array(),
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
    validator('param', type({ game_pk: 'string' })),
    validator(
      'query',
      type({
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(GameSchema).array(),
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
    validator('param', type({ game_pk: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(GameSchema).array(),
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
    validator('param', type({ game_pk: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(ScreenShotSchema).array(),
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
    validator('param', type({ game_pk: 'string' })),
    validator(
      'query',
      type({
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(GameStoreFullSchema).array(),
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
    validator('param', type({ game_pk: 'string' })),
    validator(
      'query',
      type({
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    validator('param', type({ id: 'string' })),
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
    validator('param', type({ id: 'string' })),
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
    validator('param', type({ id: 'string' })),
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
    validator('param', type({ id: 'string' })),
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
    validator('param', type({ id: 'string' })),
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
    validator('param', type({ id: 'string' })),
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
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
