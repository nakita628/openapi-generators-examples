import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  FlairSchema,
  TitleSchema,
  PatronSchema,
  PatronColorSchema,
  Top10sSchema,
  LeaderboardSchema,
  UserSchema,
  UserExtendedSchema,
  PerfTypeSchema,
  RatingHistorySchema,
  LightUserSchema,
  PerfStatSchema,
  GameColorSchema,
  VariantKeySchema,
  UserActivitySchema,
  PuzzleAndGameSchema,
  PuzzleBatchSelectSchema,
  PuzzleBatchSolveRequestSchema,
  PuzzleBatchSolveResponseSchema,
  PuzzleActivitySchema,
  PuzzleReplaySchema,
  PuzzleDashboardSchema,
  PuzzleStormDashboardSchema,
  PuzzleRacerSchema,
  PuzzleRaceResultsSchema,
  NotFoundSchema,
  UserPreferencesSchema,
  OkSchema,
  GamePgnSchema,
  SpeedSchema,
  GameJsonSchema,
  SpectatorGameChatSchema,
  GameStreamSchema,
  GameSourceSchema,
  GameStatusSchema,
  VariantSchema,
  MoveStreamSchema,
  TvGameSchema,
  TvFeedSchema,
  ArenaTournamentSchema,
  ArenaTournamentsSchema,
  FromPositionFENSchema,
  ArenaSheetSchema,
  ArenaTournamentFullSchema,
  ErrorSchema,
  ArenaTournamentPlayedSchema,
  SwissFromPositionFENSchema,
  SwissStatusSchema,
  SwissTournamentSchema,
  SwissUnauthorisedEditSchema,
  StudyPgnSchema,
  StudyUserSelectionSchema,
  StudyImportPgnChaptersSchema,
  StudyMetadataSchema,
  BroadcastWithRoundsSchema,
  BroadcastWithLastRoundSchema,
  BroadcastTopSchema,
  BroadcastByUserSchema,
  BroadcastWithRoundsAndFullGroupSchema,
  BroadcastRoundSchema,
  BroadcastPgnPushSchema,
  BroadcastPgnSchema,
  BroadcastMyRoundSchema,
  FIDEPlayerSchema,
  FIDEPlayerRatingsSchema,
  SimulSchema,
  TeamSchema,
  TeamPaginatorJsonSchema,
  ArenaStatusNameSchema,
  TeamRequestWithUserSchema,
  CrosstableSchema,
  LightUserOnlineSchema,
  UserNoteSchema,
  GameStartEventSchema,
  GameFinishEventSchema,
  ChallengeColorSchema,
  ChallengeJsonSchema,
  ChallengeEventSchema,
  ChallengeCanceledEventSchema,
  ChallengeDeclinedEventSchema,
  GameStateEventSchema,
  GameFullEventSchema,
  ChatLineEventSchema,
  OpponentGoneEventSchema,
  PlayerGameChatSchema,
  ChallengeOpenJsonSchema,
  BulkPairingSchema,
  CloudEvalSchema,
  ExternalEngineSchema,
  ExternalEngineRegistrationSchema,
  ExternalEngineWorkSchema,
  OAuthErrorSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/users/status',
    describeRoute({
      operationId: 'apiUsersStatus',
      summary: 'Get real-time users status',
      description:
        "Read the `online`, `playing` and `streaming` flags of several users.\nThis API is very fast and cheap on lichess side.\nSo you can call it quite often (like once every 5 seconds).\nUse it to track players and know when they're connected on lichess and playing games.\n",
      tags: ['Users'],
      security: [],
      responses: {
        '200': {
          description: 'The list of users and their respective statuses.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    id: z.string(),
                    name: z.string(),
                    flair: FlairSchema.exactOptional(),
                    title: TitleSchema.exactOptional(),
                    online: z.boolean().exactOptional(),
                    playing: z.boolean().exactOptional(),
                    streaming: z.boolean().exactOptional(),
                    patron: PatronSchema.exactOptional(),
                    patronColor: PatronColorSchema.exactOptional(),
                  }),
                ),
              ),
              examples: {
                default: { $ref: '#/components/examples/users-getRealTimeUsersStatus.json' },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        ids: z.string(),
        withSignal: z.stringbool().exactOptional(),
        withGameIds: z.stringbool().exactOptional(),
        withGameMetas: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/player',
    describeRoute({
      operationId: 'player',
      summary: 'Get all top 10',
      tags: ['Users'],
      security: [],
      description:
        'Get the top 10 players for each speed and variant.\nSee <https://lichess.org/player>.\n',
      responses: {
        '200': {
          description: 'The list of variants with their respective top players.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(Top10sSchema),
              examples: { default: { $ref: '#/components/examples/users-getAllTop10.json' } },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/player/top/:nb/:perfType',
    describeRoute({
      operationId: 'playerTopNbPerfType',
      summary: 'Get one leaderboard',
      tags: ['Users'],
      security: [],
      description:
        'Get the leaderboard for a single speed or variant (a.k.a. `perfType`).\nThere is no leaderboard for correspondence or puzzles.\nSee <https://lichess.org/player/top/bullet>.\n',
      responses: {
        '200': {
          description: 'The list of top players for the variant.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/vnd.lichess.v3+json': {
              schema: resolver(LeaderboardSchema),
              examples: { default: { $ref: '#/components/examples/users-getOneLeaderboard.json' } },
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        nb: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .meta({ examples: [100] }),
        perfType: z
          .enum([
            'ultraBullet',
            'bullet',
            'blitz',
            'rapid',
            'classical',
            'chess960',
            'crazyhouse',
            'antichess',
            'atomic',
            'horde',
            'kingOfTheHill',
            'racingKings',
            'threeCheck',
          ])
          .meta({ examples: ['bullet'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/:username',
    describeRoute({
      operationId: 'apiUser',
      summary: 'Get user public data',
      description: 'Read public data of a user.\n',
      tags: ['Users'],
      security: [{ OAuth2: [] }],
      responses: {
        '200': {
          description: 'The information of the user.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(UserExtendedSchema),
              examples: { default: { $ref: '#/components/examples/users-getUserPublicData.json' } },
            },
          },
        },
      },
    }),
    validator('param', z.object({ username: z.string() })),
    validator(
      'query',
      z.object({
        trophies: z.stringbool().default(false).exactOptional(),
        profile: z.stringbool().default(true).exactOptional(),
        rank: z.stringbool().default(false).exactOptional(),
        fideId: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/:username/rating-history',
    describeRoute({
      operationId: 'apiUserRatingHistory',
      summary: 'Get rating history of a user',
      description:
        'Read rating history of a user, for all perf types.\nThere is at most one entry per day.\nFormat of an entry is `[year, month, day, rating]`.\n`month` starts at zero (January).\n\nNote: Rating history is generated on demand by [Authenticated OAuth requests](#description/authentication).\nUnauthenticated requests will return a cached version of the rating history if present, otherwise an empty array.\n',
      tags: ['Users'],
      security: [],
      responses: {
        '200': {
          description: 'The rating history of the user.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(RatingHistorySchema),
              examples: {
                default: { $ref: '#/components/examples/users-getRatingHistoryOfAUser.json' },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/:username/perf/:perf',
    describeRoute({
      operationId: 'apiUserPerf',
      summary: 'Get performance statistics of a user',
      description:
        'Read performance statistics of a user, for a single performance.\nSimilar to the [performance pages on the website](https://lichess.org/@/thibault/perf/bullet).\n',
      tags: ['Users'],
      security: [],
      responses: {
        '200': {
          description: 'The performance statistics of the user',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(PerfStatSchema),
              examples: {
                default: {
                  $ref: '#/components/examples/users-getPerformanceStatisticsOfAUser.json',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ username: z.string(), perf: PerfTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/:username/activity',
    describeRoute({
      operationId: 'apiUserActivity',
      summary: 'Get user activity',
      description: 'Read data to generate the activity feed of a user.\n',
      tags: ['Users'],
      security: [],
      responses: {
        '200': {
          description: 'The activity feed of the user.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(z.array(UserActivitySchema)),
              examples: { default: { $ref: '#/components/examples/users-getUserActivity.json' } },
            },
          },
        },
      },
    }),
    validator('param', z.object({ username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/puzzle/daily',
    describeRoute({
      operationId: 'apiPuzzleDaily',
      summary: 'Get the daily puzzle',
      description: 'Get the daily Lichess puzzle in JSON format.\n',
      tags: ['Puzzles'],
      security: [],
      responses: {
        '200': {
          description: 'The daily puzzle.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(PuzzleAndGameSchema),
              examples: { default: { $ref: '#/components/examples/puzzles-getDailyPuzzle.json' } },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/puzzle/:id',
    describeRoute({
      operationId: 'apiPuzzleId',
      summary: 'Get a puzzle by its ID',
      description: 'Get a single Lichess puzzle in JSON format.',
      tags: ['Puzzles'],
      security: [],
      responses: {
        '200': {
          description: 'The requested puzzle.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(PuzzleAndGameSchema),
              examples: { default: { $ref: '#/components/examples/puzzles-getPuzzleById.json' } },
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/puzzle/next',
    describeRoute({
      operationId: 'apiPuzzleNext',
      summary: 'Get a new puzzle',
      description:
        'Get a random Lichess puzzle in JSON format.\n\nIf authenticated, only returns puzzles that the user has never seen before.\n\n**DO NOT** use this endpoint to enumerate puzzles for mass download. Instead, download the [full public puzzle database](https://database.lichess.org/#puzzles).\n',
      tags: ['Puzzles'],
      security: [{ OAuth2: ['puzzle:read'] }],
      responses: {
        '200': {
          description: 'The requested puzzle.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(PuzzleAndGameSchema),
              examples: { default: { $ref: '#/components/examples/puzzles-getNewPuzzle.json' } },
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        angle: z.string().exactOptional(),
        difficulty: z.enum(['easiest', 'easier', 'normal', 'harder', 'hardest']).exactOptional(),
        color: z.enum(['white', 'black']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/puzzle/batch/:angle',
    describeRoute({
      operationId: 'apiPuzzleBatchSelect',
      summary: 'Get multiple puzzles at once',
      description:
        'Get a batch of random Lichess puzzles in JSON format.\n\nIf authenticated, only returns puzzles that the user has never seen before.\n\n**DO NOT** use this endpoint to enumerate puzzles for mass download. Instead, download the [full public puzzle database](https://database.lichess.org/#puzzles).\n',
      tags: ['Puzzles'],
      security: [{ OAuth2: ['puzzle:read'] }],
      responses: {
        '200': {
          description: 'The requested puzzles.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(PuzzleBatchSelectSchema),
              examples: {
                default: { $ref: '#/components/examples/puzzles-getMultiplePuzzlesAtOnce.json' },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ angle: z.string().meta({ examples: ['mix'] }) })),
    validator(
      'query',
      z.object({
        difficulty: z.enum(['easiest', 'easier', 'normal', 'harder', 'hardest']).exactOptional(),
        nb: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .default(15)
          .meta({ examples: [10] })
          .exactOptional(),
        color: z.enum(['white', 'black']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/puzzle/batch/:angle',
    describeRoute({
      operationId: 'apiPuzzleBatchSolve',
      summary: 'Solve multiple puzzles at once',
      description: 'Set puzzles as solved and update ratings.\n',
      tags: ['Puzzles'],
      security: [{ OAuth2: ['puzzle:write'] }],
      responses: {
        '200': {
          description:
            'The solved puzzles, named `rounds`, and a new puzzle batch named `puzzles`.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(PuzzleBatchSolveResponseSchema),
              examples: {
                default: { $ref: '#/components/examples/puzzles-solveMultiplePuzzlesAtOnce.json' },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ angle: z.string().meta({ examples: ['mix'] }) })),
    validator(
      'query',
      z.object({
        nb: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(50),
          )
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    ),
    validator('json', PuzzleBatchSolveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/puzzle/activity',
    describeRoute({
      operationId: 'apiPuzzleActivity',
      summary: 'Get your puzzle activity',
      description:
        'Download your puzzle activity in [ndjson](#description/streaming-with-nd-json) format.\nPuzzle activity is sorted by reverse chronological order (most recent first)\nWe recommend streaming the response, for it can be very long.\n',
      tags: ['Puzzles'],
      security: [{ OAuth2: ['puzzle:read'] }],
      responses: {
        '200': {
          description: 'The puzzle activity of the logged in user.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/x-ndjson': {
              schema: resolver(PuzzleActivitySchema),
              examples: {
                default: { $ref: '#/components/examples/puzzles-getYourPuzzleActivity.json' },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1356998400070),
          )
          .exactOptional(),
        since: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1356998400070),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/puzzle/replay/:days/:theme',
    describeRoute({
      operationId: 'apiPuzzleReplay',
      summary: 'Get puzzles to replay',
      description: 'Gets the puzzle IDs of remaining puzzles to re-attempt in JSON format.',
      tags: ['Puzzles'],
      security: [{ OAuth2: ['puzzle:read'] }],
      responses: {
        '200': {
          description: 'The requested puzzles to replay.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(PuzzleReplaySchema),
              examples: {
                default: { $ref: '#/components/examples/puzzles-getPuzzlesToReplay.json' },
              },
            },
          },
        },
        '404': {
          description: 'No puzzles to replay were found',
          content: {
            'application/json': {
              schema: resolver(z.object({ error: z.string().exactOptional() })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        days: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        theme: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/puzzle/dashboard/:days',
    describeRoute({
      operationId: 'apiPuzzleDashboard',
      summary: 'Get your puzzle dashboard',
      description:
        'Download your [puzzle dashboard](https://lichess.org/training/dashboard/30/dashboard) as JSON.\nAlso includes all puzzle themes played, with aggregated results.\nAllows re-creating the [improvement/strengths](https://lichess.org/training/dashboard/30/improvementAreas) interfaces.\n',
      tags: ['Puzzles'],
      security: [{ OAuth2: ['puzzle:read'] }],
      responses: {
        '200': {
          description: 'The puzzle dashboard of the logged in user.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(PuzzleDashboardSchema),
              examples: {
                default: { $ref: '#/components/examples/puzzles-getYourPuzzleDashboard.json' },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        days: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storm/dashboard/:username',
    describeRoute({
      operationId: 'apiStormDashboard',
      summary: 'Get the storm dashboard of a player',
      description:
        'Download the [storm dashboard](https://lichess.org/storm/dashboard/mrbasso) of any player as JSON.\nContains the aggregated highscores, and the history of storm runs aggregated by days.\nUse `?days=0` if you only care about the highscores.\n',
      tags: ['Puzzles'],
      security: [],
      responses: {
        '200': {
          description: 'The storm dashboard of a player.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(PuzzleStormDashboardSchema),
              examples: {
                default: { $ref: '#/components/examples/puzzles-getStormDashboardOfPlayer.json' },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ username: z.string() })),
    validator(
      'query',
      z.object({
        days: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(365),
          )
          .default(30)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/racer',
    describeRoute({
      operationId: 'racerPost',
      summary: 'Create and join a puzzle race',
      description:
        'Create a new private [puzzle race](https://lichess.org/racer).\nThe Lichess user who creates the race must join the race page,\nand manually start the race when enough players have joined.\n- <https://lichess.org/racer>\n',
      tags: ['Puzzles'],
      security: [{ OAuth2: ['racer:write'] }],
      responses: {
        '200': {
          description: 'The new puzzle race.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(PuzzleRacerSchema),
              examples: {
                default: { $ref: '#/components/examples/puzzles-createAndJoinPuzzleRace.json' },
              },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/racer/:id',
    describeRoute({
      operationId: 'racerGet',
      summary: 'Get puzzle race results',
      description:
        'Get the results of a [puzzle race](https://lichess.org/racer).\nReturns information about players, puzzles, and the current status of the race.\n- <https://lichess.org/racer>\n\nNote that Lichess puzzle races are not persisted, and are only available\nfor 30 minutes. After that delay, they are permanently deleted.\n',
      tags: ['Puzzles'],
      security: [{ OAuth2: [] }],
      responses: {
        '200': {
          description: 'The puzzle race results.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(PuzzleRaceResultsSchema),
              examples: { default: { $ref: '#/components/examples/puzzles-getRaceResults.json' } },
            },
          },
        },
        '404': {
          description: 'The puzzle race was not found, or is no longer available.',
          content: { 'application/json': { schema: resolver(NotFoundSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users',
    describeRoute({
      operationId: 'apiUsers',
      summary: 'Get users by ID',
      tags: ['Users'],
      security: [{ OAuth2: [] }],
      description:
        'Get up to 300 users by their IDs. Users are returned in the same order as the IDs.\nThe method is `POST` to allow a longer list of IDs to be sent in the request body.\nPlease do not try to download all the Lichess users with this endpoint, or any other endpoint.\nAn API is not a way to fully export a website. We do not provide a full download of the Lichess users.\nThis endpoint is limited to 10,000 users every 10 minutes, and 150,000 every day, when the request is authenticated.\nFewer when the request is anonymous.\n',
      responses: {
        '200': {
          description: 'The list of users.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(z.array(UserSchema)),
              examples: { default: { $ref: '#/components/examples/users-getUsersById.json' } },
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        profile: z.stringbool().default(true).exactOptional(),
        rank: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/account',
    describeRoute({
      operationId: 'accountMe',
      summary: 'Get my profile',
      description: 'Public information about the logged in user.\n',
      tags: ['Account'],
      security: [{ OAuth2: [] }],
      responses: {
        '200': {
          description: 'The public information about the logged in user.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(UserExtendedSchema),
              examples: { default: { $ref: '#/components/examples/account-getMyProfile.json' } },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/account/email',
    describeRoute({
      operationId: 'accountEmail',
      summary: 'Get my email address',
      description: 'Read the email address of the logged in user.\n',
      tags: ['Account'],
      security: [{ OAuth2: ['email:read'] }],
      responses: {
        '200': {
          description: 'The email address of the logged in user.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(z.object({ email: z.string().exactOptional() })),
              examples: {
                default: { $ref: '#/components/examples/account-getMyEmailAddress.json' },
              },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/account/preferences',
    describeRoute({
      operationId: 'account',
      summary: 'Get my preferences',
      description:
        'Read the preferences of the logged in user.\n- <https://lichess.org/account/preferences/game-display>\n- <https://github.com/ornicar/lila/blob/master/modules/pref/src/main/Pref.scala>\n',
      tags: ['Account'],
      security: [{ OAuth2: ['preference:read'] }],
      responses: {
        '200': {
          description: 'The preferences of the logged in user.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  prefs: UserPreferencesSchema.exactOptional(),
                  language: z.string().exactOptional(),
                }),
              ),
              examples: {
                default: { $ref: '#/components/examples/account-getMyPreferences.json' },
              },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/account/kid',
    describeRoute({
      operationId: 'accountKid',
      summary: 'Get my kid mode status',
      description:
        'Read the kid mode status of the logged in user.\n- <https://lichess.org/account/kid>\n',
      tags: ['Account'],
      security: [{ OAuth2: ['preference:read'] }],
      responses: {
        '200': {
          description: 'The kid mode status of the logged in user.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(z.object({ kid: z.boolean().exactOptional() })),
              examples: {
                default: { $ref: '#/components/examples/account-getMyKidModeStatus.json' },
              },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/account/kid',
    describeRoute({
      operationId: 'accountKidPost',
      summary: 'Set my kid mode status',
      description:
        'Set the kid mode status of the logged in user.\n- <https://lichess.org/account/kid>\n',
      tags: ['Account'],
      security: [{ OAuth2: ['preference:write'] }],
      responses: {
        '200': {
          description: 'The kid mode status was set successfully for the logged in user.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(OkSchema),
              examples: {
                default: { $ref: '#/components/examples/account-setMyKidModeStatus.json' },
              },
            },
          },
        },
      },
    }),
    validator('query', z.object({ v: z.stringbool() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/game/:gameId/chat',
    describeRoute({
      operationId: 'gameChatGet',
      summary: 'Fetch the spectator game chat',
      description:
        'Get the messages posted in the public spectator chat of a game.\n\nGames also have a private players chat, which only the 2 players can see.\n',
      tags: ['Games'],
      security: [],
      responses: {
        '200': {
          description: 'The messages posted in the chat.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(SpectatorGameChatSchema),
              examples: {
                default: { $ref: '#/components/examples/games-fetchSpectatorChat.json' },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ gameId: z.string().meta({ examples: ['5IrD6Gzz'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/:username/current-game',
    describeRoute({
      operationId: 'apiUserCurrentGame',
      summary: 'Export ongoing game of a user',
      description:
        'Download the ongoing game, or the last game played, of a user.\nAvailable in either PGN or JSON format.\nOngoing games are delayed by 3 moves, as to prevent cheat bots from using this API.\n',
      tags: ['Games'],
      security: [],
      responses: {
        '200': {
          description:
            'The ongoing (or last) game of a user.\nThis may be in either PGN or JSON format, depending on the `Accept` header of your request.\n',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(z.xor([GamePgnSchema, GameJsonSchema])),
              examples: {
                'application/x-chess-pgn': {
                  $ref: '#/components/examples/games-apiUserCurrentGamePgn.pgn',
                },
                'application/json': {
                  $ref: '#/components/examples/games-apiUserCurrentGameJson.json',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ username: z.string() })),
    validator(
      'query',
      z.object({
        moves: z.stringbool().default(true).exactOptional(),
        pgnInJson: z.stringbool().default(false).exactOptional(),
        tags: z.stringbool().default(true).exactOptional(),
        clocks: z.stringbool().default(true).exactOptional(),
        evals: z.stringbool().default(true).exactOptional(),
        accuracy: z.stringbool().default(false).exactOptional(),
        opening: z.stringbool().default(true).exactOptional(),
        division: z.stringbool().default(false).exactOptional(),
        literate: z.stringbool().default(false).exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        accept: z
          .enum(['application/x-chess-pgn', 'application/json'])
          .default('application/x-chess-pgn')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/games/user/:username',
    describeRoute({
      operationId: 'apiGamesUser',
      summary: 'Export games of a user',
      description:
        'Download all games of any user in PGN or [ndjson](#description/streaming-with-nd-json) format.\nGames are sorted by reverse chronological order (most recent first).\nWe recommend streaming the response, for it can be very long.\n<https://lichess.org/@/german11> for instance has more than 500,000 games.\nThe game stream is throttled, depending on who is making the request:\n  - Anonymous request: 20 games per second\n  - [OAuth2 authenticated](#description/authentication) request: 30 games per second\n  - Authenticated, downloading your own games: 60 games per second\n',
      tags: ['Games'],
      security: [{ OAuth2: [] }],
      responses: {
        '200': {
          description: 'The games of the user.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/x-ndjson': {
              schema: resolver(z.xor([GamePgnSchema, GameJsonSchema])),
              examples: {
                'application/x-chess-pgn': {
                  $ref: '#/components/examples/games-apiGamesUserPgn.pgn',
                },
                'application/x-ndjson': {
                  $ref: '#/components/examples/games-apiGamesUserJson.json',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ username: z.string() })),
    validator(
      'query',
      z.object({
        since: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1356998400070),
          )
          .exactOptional(),
        until: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1356998400070),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        vs: z.string().exactOptional(),
        rated: z.stringbool().exactOptional(),
        perfType: PerfTypeSchema.exactOptional(),
        color: z.enum(['white', 'black']).exactOptional(),
        analysed: z.stringbool().exactOptional(),
        moves: z.stringbool().default(true).exactOptional(),
        pgnInJson: z.stringbool().default(false).exactOptional(),
        tags: z.stringbool().default(true).exactOptional(),
        clocks: z.stringbool().default(false).exactOptional(),
        evals: z.stringbool().default(false).exactOptional(),
        accuracy: z.stringbool().default(false).exactOptional(),
        opening: z.stringbool().default(false).exactOptional(),
        division: z.stringbool().default(false).exactOptional(),
        ongoing: z.stringbool().default(false).exactOptional(),
        finished: z.stringbool().default(true).exactOptional(),
        literate: z.stringbool().default(false).exactOptional(),
        lastFen: z.stringbool().default(false).exactOptional(),
        withBookmarked: z.stringbool().default(false).exactOptional(),
        sort: z.enum(['dateAsc', 'dateDesc']).default('dateDesc').exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        accept: z
          .enum(['application/x-chess-pgn', 'application/x-ndjson'])
          .default('application/x-chess-pgn')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/games/export/_ids',
    describeRoute({
      operationId: 'gamesExportIds',
      summary: 'Export games by IDs',
      description:
        'Download games by IDs in PGN or [ndjson](#description/streaming-with-nd-json) format, depending on the request `Accept` header.\nGames are sorted by reverse chronological order (most recent first)\nThe method is `POST` so a longer list of IDs can be sent in the request body.\n300 IDs can be submitted.\nOngoing games are delayed by 3 moves, as to prevent cheat bots from using this API.\n',
      tags: ['Games'],
      security: [],
      responses: {
        '200': {
          description: 'The representation of the games.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(z.xor([GamePgnSchema, GameJsonSchema])),
              examples: {
                'application/x-chess-pgn': {
                  $ref: '#/components/examples/games-gamesExportIds.pgn',
                },
                'application/json': { $ref: '#/components/examples/games-gamesExportIds.json' },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        moves: z.stringbool().default(true).exactOptional(),
        pgnInJson: z.stringbool().default(false).exactOptional(),
        tags: z.stringbool().default(true).exactOptional(),
        clocks: z.stringbool().default(false).exactOptional(),
        evals: z.stringbool().default(false).exactOptional(),
        accuracy: z.stringbool().default(false).exactOptional(),
        opening: z.stringbool().default(false).exactOptional(),
        division: z.stringbool().default(false).exactOptional(),
        literate: z.stringbool().default(false).exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        accept: z
          .enum(['application/x-chess-pgn', 'application/x-ndjson'])
          .default('application/x-chess-pgn')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/stream/games-by-users',
    describeRoute({
      operationId: 'gamesByUsers',
      summary: 'Stream games of users',
      description:
        'Stream the games played between a list of users, in real time.\nOnly games where **both players** are part of the list are included.\nThe stream emits an event each time a game is started or finished.\nTo also get all current ongoing games at the beginning of the stream, use the `withCurrentGames` flag.\nGames are streamed as [ndjson](#description/streaming-with-nd-json).\nMaximum number of users: 300.\nThe method is `POST` so a longer list of IDs can be sent in the request body.\n',
      tags: ['Games'],
      security: [],
      responses: {
        '200': {
          description: 'The stream of the games played between the users.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/x-ndjson': {
              schema: resolver(GameStreamSchema),
              examples: {
                default: { $ref: '#/components/examples/games-streamGamesOfUsers.json' },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({ withCurrentGames: z.stringbool().default(false).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/stream/games/:streamId',
    describeRoute({
      operationId: 'gamesByIds',
      summary: 'Stream games by IDs',
      description:
        'Creates a stream of games from an arbitrary streamId, and a list of game IDs.\nThe stream first outputs the games that already exists, then emits an event each time a game is started or finished.\nGames are streamed as [ndjson](#description/streaming-with-nd-json).\nMaximum number of games: 500 for anonymous requests, or 1000 for [OAuth2 authenticated](#description/authentication) requests.\nWhile the stream is open, it is possible to [add new game IDs to watch](#tag/games/POST/api/stream/games/{streamId}/add).\n',
      tags: ['Games'],
      security: [],
      responses: {
        '200': {
          description: 'The stream of the games matching the requested IDs.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/x-ndjson': {
              schema: resolver(GameStreamSchema),
              examples: { default: { $ref: '#/components/examples/games-streamGamesOfIds.json' } },
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        streamId: z
          .string()
          .meta({
            description:
              'Arbitrary stream ID that you can later use to add game IDs to the stream.',
            examples: ['myAppName-someRandomId'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/stream/games/:streamId/add',
    describeRoute({
      operationId: 'gamesByIdsAdd',
      summary: 'Add game IDs to stream',
      description:
        'Add new game IDs for [an existing stream](#tag/games/POST/api/stream/games/{streamId}) to watch.\nThe stream will immediately outputs the games that already exists, then emit an event each time a game is started or finished.\n',
      tags: ['Games'],
      security: [],
      responses: {
        '200': {
          description: 'The game IDs have been added to the stream.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(OkSchema),
              examples: {
                default: { $ref: '#/components/examples/games-addGameIdsToStream.json' },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        streamId: z
          .string()
          .meta({
            description:
              'The stream ID you used to [create the stream](#tag/games/POST/api/stream/games/{streamId}).',
            examples: ['myAppName-someRandomId'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/account/playing',
    describeRoute({
      operationId: 'apiAccountPlaying',
      summary: 'Get my ongoing games',
      description:
        'Get the ongoing games of the current user.\nReal-time and correspondence games are included.\nThe most urgent games are listed first.\n',
      tags: ['Games'],
      security: [{ OAuth2: [] }],
      responses: {
        '200': {
          description: 'The ongoing games of the logged in user.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  nbMyTurn: z
                    .int()
                    .meta({ description: 'Number of games where it is my turn to play' }),
                  nowPlaying: z
                    .array(
                      z.object({
                        fullId: z.string(),
                        gameId: z.string(),
                        fen: z.string(),
                        color: GameColorSchema,
                        lastMove: z.string(),
                        source: GameSourceSchema,
                        status: GameStatusSchema.exactOptional(),
                        variant: VariantSchema,
                        speed: SpeedSchema,
                        perf: PerfTypeSchema,
                        rated: z.boolean(),
                        rating: z.int(),
                        hasMoved: z.boolean(),
                        opponent: z.xor([
                          z.strictObject({
                            id: z.string(),
                            username: z.string(),
                            rating: z.int().exactOptional(),
                            ratingDiff: z.int().exactOptional(),
                          }),
                          z.strictObject({ id: z.null(), username: z.string() }),
                          z.strictObject({
                            id: z.null(),
                            username: z.string(),
                            ai: z.int().meta({ description: 'AI level, from 1 to 8.' }),
                          }),
                        ]),
                        isMyTurn: z.boolean(),
                        secondsLeft: z.int(),
                        tournamentId: z.string().exactOptional(),
                        swissId: z.string().exactOptional(),
                        winner: GameColorSchema.exactOptional(),
                        ratingDiff: z.int().exactOptional(),
                      }),
                    )
                    .meta({ description: "Games I'm currently playing" }),
                }),
              ),
              examples: {
                player: { $ref: '#/components/examples/account-playing-user.json' },
                ai: { $ref: '#/components/examples/account-playing-ai.json' },
                anon: { $ref: '#/components/examples/account-playing-anon.json' },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        nb: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .default(9)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/stream/game/:id',
    describeRoute({
      operationId: 'streamGame',
      summary: 'Stream moves of a game',
      description:
        'Stream positions and moves of any ongoing game, in [ndjson](#description/streaming-with-nd-json).\nA description of the game is sent as a first message.\nThen a message is sent each time a move is played.\nFinally, a description of the game is sent when it finishes, and the stream is closed.\nOngoing games are delayed by 3 moves, as to prevent cheat bots from using this API.\nNo more than 8 game streams can be opened at the same time from the same IP address.\n',
      tags: ['Games'],
      security: [],
      responses: {
        '200': {
          description: 'The stream of the game moves.',
          content: {
            'application/x-ndjson': {
              schema: resolver(MoveStreamSchema),
              examples: { default: { $ref: '#/components/examples/games-streamGameMoves.json' } },
            },
          },
        },
        '429': {
          description: 'Too many streams opened at the same time from this IP.',
          content: {
            'application/json': {
              schema: resolver(z.object({ error: z.string().exactOptional() })),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string().meta({ examples: ['LuGQwhBb'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/import',
    describeRoute({
      operationId: 'gameImport',
      summary: 'Import one game',
      description:
        'Import a game from PGN. See <https://lichess.org/paste>.\nRate limiting: 200 games per hour for OAuth requests, 100 games per hour for anonymous requests.\nTo broadcast ongoing games, consider [pushing to a broadcast instead](#tag/broadcasts/POST/api/broadcast/round/{broadcastRoundId}/push).\nTo analyse a position or a line, just construct an analysis board URL (most standard tags supported if URL-encoded):\n[https://lichess.org/analysis/pgn/e4_e5_Nf3_Nc6_Bc4_Bc5_Bxf7+](https://lichess.org/analysis/pgn/e4_e5_Nf3_Nc6_Bc4_Bc5_Bxf7+)\n',
      tags: ['Games'],
      security: [{ OAuth2: [] }],
      responses: {
        '200': {
          description: 'The game was successfully imported.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z.string().meta({ description: 'The game ID' }).exactOptional(),
                  url: z.url().meta({ description: 'The game URL' }).exactOptional(),
                }),
              ),
              examples: { default: { $ref: '#/components/examples/games-importGame.json' } },
            },
          },
        },
      },
    }),
    validator(
      'form',
      z.object({
        pgn: z
          .string()
          .meta({
            description: 'The PGN. It can contain only one game. Most standard tags are supported.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/games/export/imports',
    describeRoute({
      operationId: 'apiImportedGamesUser',
      summary: 'Export your imported games',
      description: 'Download all games imported by you. Games are exported in PGN format.',
      tags: ['Games'],
      security: [{ OAuth2: [] }],
      responses: {
        '200': {
          description: 'Imported games in PGN format',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/x-chess-pgn': {
              schema: resolver(GamePgnSchema),
              examples: { pgn: { $ref: '#/components/examples/games-exportImportedGames.pgn' } },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/games/export/bookmarks',
    describeRoute({
      operationId: 'apiExportBookmarks',
      summary: 'Export your bookmarked games',
      description:
        'Download all games bookmarked by you, in PGN or [ndjson](#description/streaming-with-nd-json) format.\nGames are sorted by reverse chronological order (most recent first).\nWe recommend streaming the response, for it can be very long.\n',
      tags: ['Games'],
      security: [{ OAuth2: [] }],
      responses: {
        '200': {
          description: 'The bookmarked games of the user.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(z.xor([GamePgnSchema, GameJsonSchema])),
              examples: {
                'application/x-chess-pgn': {
                  $ref: '#/components/examples/games-exportBookmarkedGames.pgn',
                },
                'application/x-ndjson': {
                  $ref: '#/components/examples/games-exportBookmarkedGames.json',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        since: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1356998400070),
          )
          .exactOptional(),
        until: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1356998400070),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        moves: z.stringbool().default(true).exactOptional(),
        pgnInJson: z.stringbool().default(false).exactOptional(),
        tags: z.stringbool().default(true).exactOptional(),
        clocks: z.stringbool().default(false).exactOptional(),
        evals: z.stringbool().default(false).exactOptional(),
        accuracy: z.stringbool().default(false).exactOptional(),
        opening: z.stringbool().default(false).exactOptional(),
        division: z.stringbool().default(false).exactOptional(),
        literate: z.stringbool().default(false).exactOptional(),
        lastFen: z.stringbool().default(false).exactOptional(),
        sort: z.enum(['dateAsc', 'dateDesc']).default('dateDesc').exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        accept: z
          .enum(['application/x-chess-pgn', 'application/x-ndjson'])
          .default('application/x-chess-pgn')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/version',
    describeRoute({
      operationId: 'apiVersion',
      summary: 'Get server version',
      description:
        'Get the date and git commit of the server code currently deployed.\nSource code: [github.com/lichess-org/lila](https://github.com/lichess-org/lila).\n',
      tags: ['Server'],
      security: [],
      responses: {
        '200': {
          description: 'The server version.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  server: z.object({
                    date: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'When the deployed server was built' }),
                    commit: z
                      .string()
                      .meta({ description: 'Git commit hash of the deployed lila version' }),
                  }),
                }),
              ),
              examples: { default: { $ref: '#/components/examples/server-getServerVersion.json' } },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tv/channels',
    describeRoute({
      operationId: 'tvChannels',
      summary: 'Get current TV games',
      description:
        'Get basic info about the best games being played for each speed and variant,\nbut also computer games and bot games.\nSee [lichess.org/tv](https://lichess.org/tv).\n',
      tags: ['TV'],
      security: [],
      responses: {
        '200': {
          description: 'The list of games being played for each speed and variant.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  bot: TvGameSchema,
                  blitz: TvGameSchema,
                  racingKings: TvGameSchema,
                  ultraBullet: TvGameSchema,
                  bullet: TvGameSchema,
                  classical: TvGameSchema,
                  threeCheck: TvGameSchema,
                  antichess: TvGameSchema,
                  computer: TvGameSchema,
                  horde: TvGameSchema,
                  rapid: TvGameSchema,
                  atomic: TvGameSchema,
                  crazyhouse: TvGameSchema,
                  chess960: TvGameSchema,
                  kingOfTheHill: TvGameSchema,
                  best: TvGameSchema,
                }),
              ),
              examples: { default: { $ref: '#/components/examples/tv-getCurrentTvGames.json' } },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tv/feed',
    describeRoute({
      operationId: 'tvFeed',
      summary: 'Stream current TV game',
      description:
        'Stream positions and moves of the current [TV game](https://lichess.org/tv) in [ndjson](#description/streaming-with-nd-json).\nTry it with `curl https://lichess.org/api/tv/feed`.\n',
      tags: ['TV'],
      security: [],
      responses: {
        '200': {
          description: 'The stream of the current TV game.',
          content: {
            'application/x-ndjson': {
              schema: resolver(TvFeedSchema),
              examples: {
                'new featured game': {
                  $ref: '#/components/examples/tv-streamCurrentTvGame-newGame.json',
                },
                move: { $ref: '#/components/examples/tv-streamCurrentTvGame-move.json' },
              },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tv/:channel/feed',
    describeRoute({
      operationId: 'tvChannelFeed',
      summary: 'Stream current TV game of a TV channel',
      description:
        "Stream positions and moves of a current [TV channel's game](https://lichess.org/tv/rapid) in [ndjson](#description/streaming-with-nd-json).\nTry it with `curl https://lichess.org/api/tv/rapid/feed`.\n",
      tags: ['TV'],
      security: [],
      responses: {
        '200': {
          description: 'The stream of the current TV game of a TV channel.',
          content: {
            'application/x-ndjson': {
              schema: resolver(TvFeedSchema),
              examples: {
                'new featured game': {
                  $ref: '#/components/examples/tv-streamCurrentTvGame-newGame.json',
                },
                move: { $ref: '#/components/examples/tv-streamCurrentTvGame-move.json' },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ channel: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tv/:channel',
    describeRoute({
      operationId: 'tvChannelGames',
      summary: 'Get best ongoing games of a TV channel',
      description:
        'Get a list of ongoing games for a given TV channel. Similar to [lichess.org/games](https://lichess.org/games).\nAvailable in PGN or [ndjson](#description/streaming-with-nd-json) format, depending on the request `Accept` header.\n',
      tags: ['TV'],
      security: [],
      responses: {
        '200': {
          description: 'The representation of the games.',
          content: {
            'application/x-chess-pgn': {
              schema: resolver(GamePgnSchema),
              examples: {
                pgn: { $ref: '#/components/examples/tv-getBestOngoingGamesOfTvChannel.pgn' },
              },
            },
            'application/x-ndjson': {
              schema: resolver(GameJsonSchema),
              examples: {
                default: { $ref: '#/components/examples/tv-getBestOngoingGamesOfTvChannel.json' },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ channel: z.string() })),
    validator(
      'query',
      z.object({
        nb: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(30),
          )
          .default(10)
          .exactOptional(),
        moves: z.stringbool().default(true).exactOptional(),
        pgnInJson: z.stringbool().default(false).exactOptional(),
        tags: z.stringbool().default(true).exactOptional(),
        clocks: z.stringbool().default(false).exactOptional(),
        opening: z.stringbool().default(false).exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        accept: z
          .enum(['application/x-chess-pgn', 'application/x-ndjson'])
          .default('application/x-chess-pgn')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tournament',
    describeRoute({
      operationId: 'apiTournament',
      summary: 'Get current tournaments',
      description:
        'Get recently active and finished tournaments.\nThis API is used to display the [Lichess tournament schedule](https://lichess.org/tournament).\n',
      tags: ['Tournaments (Arena)'],
      security: [],
      responses: {
        '200': {
          description: 'The list of current tournaments.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(ArenaTournamentsSchema),
              examples: {
                default: { $ref: '#/components/examples/arenas-getCurrentTournaments.json' },
              },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tournament',
    describeRoute({
      operationId: 'apiTournamentPost',
      summary: 'Create a new Arena tournament',
      description:
        'Create a public or private Arena tournament.\nThis endpoint mirrors the form on <https://lichess.org/tournament/new>.\nYou can create up to 12 public tournaments per day, or 24 private tournaments.\nA team battle can be created by specifying the `teamBattleByTeam` argument.\nAdditional restrictions:\n  - clockTime + clockIncrement > 0\n  - 15s and 0+1 variant tournaments cannot be rated\n  - Clock time in comparison to tournament length must be reasonable: 3 <= (minutes * 60) / (96 * clockTime + 48 * clockIncrement + 15) <= 150\n',
      tags: ['Tournaments (Arena)'],
      security: [{ OAuth2: ['tournament:write'] }],
      responses: {
        '200': {
          description: 'The Arena tournament has been successfully created.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(ArenaTournamentFullSchema),
              examples: { default: { $ref: '#/components/examples/arenas-createArena.json' } },
            },
          },
        },
        '400': {
          description: 'The creation of the Arena tournament failed.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'form',
      z.object({
        name: z
          .string()
          .min(2)
          .max(30)
          .meta({
            description: 'The tournament name. Leave empty to get a random Grandmaster name',
          })
          .exactOptional(),
        clockTime: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([
              z.literal(0),
              z.literal(0.25),
              z.literal(0.5),
              z.literal(0.75),
              z.literal(1),
              z.literal(1.5),
              z.literal(2),
              z.literal(3),
              z.literal(4),
              z.literal(5),
              z.literal(6),
              z.literal(7),
              z.literal(8),
              z.literal(10),
              z.literal(15),
              z.literal(20),
              z.literal(25),
              z.literal(30),
              z.literal(40),
              z.literal(50),
              z.literal(60),
            ]),
          )
          .meta({ description: 'Clock initial time in minutes', examples: [2] }),
        clockIncrement: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(0),
              z.literal(1),
              z.literal(2),
              z.literal(3),
              z.literal(4),
              z.literal(5),
              z.literal(6),
              z.literal(7),
              z.literal(10),
              z.literal(15),
              z.literal(20),
              z.literal(25),
              z.literal(30),
              z.literal(40),
              z.literal(50),
              z.literal(60),
            ]),
          )
          .meta({ description: 'Clock increment in seconds', examples: [1] }),
        minutes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(20),
              z.literal(25),
              z.literal(30),
              z.literal(35),
              z.literal(40),
              z.literal(45),
              z.literal(50),
              z.literal(55),
              z.literal(60),
              z.literal(70),
              z.literal(80),
              z.literal(90),
              z.literal(100),
              z.literal(110),
              z.literal(120),
              z.literal(150),
              z.literal(180),
              z.literal(210),
              z.literal(240),
              z.literal(270),
              z.literal(300),
              z.literal(330),
              z.literal(360),
              z.literal(420),
              z.literal(480),
              z.literal(540),
              z.literal(600),
              z.literal(720),
            ]),
          )
          .meta({ description: 'How long the tournament lasts, in minutes', examples: [60] }),
        waitMinutes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(1),
              z.literal(2),
              z.literal(3),
              z.literal(5),
              z.literal(10),
              z.literal(15),
              z.literal(20),
              z.literal(30),
              z.literal(45),
              z.literal(60),
            ]),
          )
          .default(5)
          .meta({
            description: 'How long to wait before starting the tournament, from now, in minutes',
          })
          .exactOptional(),
        startDate: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'Timestamp (in milliseconds) to start the tournament at a given date and time. Overrides the `waitMinutes` setting',
          })
          .exactOptional(),
        variant: VariantKeySchema.exactOptional(),
        rated: z
          .stringbool()
          .default(true)
          .meta({ description: 'Games are rated and impact players ratings' })
          .exactOptional(),
        position: FromPositionFENSchema.exactOptional(),
        berserkable: z
          .stringbool()
          .default(true)
          .meta({
            description:
              'Whether the players can use berserk. Only allowed if clockIncrement <= clockTime * 2',
          })
          .exactOptional(),
        streakable: z
          .stringbool()
          .default(true)
          .meta({ description: 'After 2 wins, consecutive wins grant 4 points instead of 2.' })
          .exactOptional(),
        hasChat: z
          .stringbool()
          .default(true)
          .meta({ description: 'Whether the players can discuss in a chat' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Anything you want to tell players about the tournament' })
          .exactOptional(),
        password: z
          .string()
          .meta({
            description:
              'Make the tournament private, and restrict access with a password.\nYou can also [generate user-specific entry codes](https://github.com/lichess-org/api-demo/tree/master/example/tournament-entry-code)\nbased on this password.\n',
          })
          .exactOptional(),
        teamBattleByTeam: z
          .string()
          .meta({
            description:
              'Set the ID of a team you lead to create a team battle.\nThe other teams can be added using the [team battle edit endpoint](#tag/arena-tournaments/POST/api/tournament/team-battle/{id}).\n',
          })
          .exactOptional(),
        'conditions.teamMember.teamId': z
          .string()
          .meta({
            description:
              'Restrict entry to members of a team.\nThe teamId is the last part of a team URL, e.g. `https://lichess.org/team/coders` has teamId = `coders`.\nLeave empty to let everyone join the tournament.\nDo not use this to create team battles, use `teamBattleByTeam` instead.\n',
          })
          .exactOptional(),
        'conditions.minRating.rating': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(1000),
              z.literal(1100),
              z.literal(1200),
              z.literal(1300),
              z.literal(1400),
              z.literal(1500),
              z.literal(1600),
              z.literal(1700),
              z.literal(1800),
              z.literal(1900),
              z.literal(2000),
              z.literal(2100),
              z.literal(2200),
              z.literal(2300),
              z.literal(2400),
              z.literal(2500),
              z.literal(2600),
            ]),
          )
          .meta({
            description: 'Minimum rating to join. Leave empty to let everyone join the tournament.',
          })
          .exactOptional(),
        'conditions.maxRating.rating': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(2200),
              z.literal(2100),
              z.literal(2000),
              z.literal(1900),
              z.literal(1800),
              z.literal(1700),
              z.literal(1600),
              z.literal(1500),
              z.literal(1400),
              z.literal(1300),
              z.literal(1200),
              z.literal(1100),
              z.literal(1000),
              z.literal(900),
              z.literal(800),
            ]),
          )
          .meta({
            description:
              'Maximum rating to join. Based on best rating reached in the last 7 days. Leave empty to let everyone join the tournament.',
          })
          .exactOptional(),
        'conditions.nbRatedGame.nb': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(0),
              z.literal(5),
              z.literal(10),
              z.literal(15),
              z.literal(20),
              z.literal(30),
              z.literal(40),
              z.literal(50),
              z.literal(75),
              z.literal(100),
              z.literal(150),
              z.literal(200),
            ]),
          )
          .meta({ description: 'Minimum number of rated games required to join.' })
          .exactOptional(),
        'conditions.allowList': z
          .string()
          .meta({
            description:
              'Predefined list of usernames that are allowed to join, separated by commas.\nIf this list is non-empty, then usernames absent from this list will be forbidden to join.\nAdding `%titled` to the list additionally allows any titled player to join.\nExample: `thibault,german11,%titled`\n',
          })
          .exactOptional(),
        'conditions.bots': z
          .stringbool()
          .default(false)
          .meta({ description: 'Whether bots are allowed to join the tournament.' })
          .exactOptional(),
        'conditions.accountAge': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(1),
              z.literal(3),
              z.literal(7),
              z.literal(14),
              z.literal(30),
              z.literal(60),
              z.literal(90),
              z.literal(180),
              z.literal(365),
              z.literal(730),
              z.literal(1095),
            ]),
          )
          .meta({ description: 'Minium account age in days required to join.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tournament/:id',
    describeRoute({
      operationId: 'tournament',
      summary: 'Get info about an Arena tournament',
      description:
        "Get detailed info about recently finished, current, or upcoming tournament's duels, player standings, and other info.\n",
      tags: ['Tournaments (Arena)'],
      security: [],
      responses: {
        '200': {
          description: 'The information of the Arena tournament.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(ArenaTournamentFullSchema),
              examples: { default: { $ref: '#/components/examples/arenas-getArenaById.json' } },
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tournament/:id',
    describeRoute({
      operationId: 'apiTournamentUpdate',
      summary: 'Update an Arena tournament',
      description:
        'Update an Arena tournament.\nBe mindful not to make important changes to ongoing tournaments.\nCan be used to update a team battle.\nAdditional restrictions:\n  - clockTime + clockIncrement > 0\n  - 15s and 0+1 variant tournaments cannot be rated\n  - Clock time in comparison to tournament length must be reasonable: 3 <= (minutes * 60) / (96 * clockTime + 48 * clockIncrement + 15) <= 150\n',
      tags: ['Tournaments (Arena)'],
      security: [{ OAuth2: ['tournament:write'] }],
      responses: {
        '200': {
          description: 'The Arena tournament was successfully updated.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(ArenaTournamentFullSchema),
              examples: { default: { $ref: '#/components/examples/arenas-updateArena.json' } },
            },
          },
        },
        '400': {
          description: 'The update of the Arena tournament failed.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'form',
      z.object({
        name: z
          .string()
          .min(2)
          .max(30)
          .meta({
            description: 'The tournament name. Leave empty to get a random Grandmaster name',
          })
          .exactOptional(),
        clockTime: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([
              z.literal(0),
              z.literal(0.25),
              z.literal(0.5),
              z.literal(0.75),
              z.literal(1),
              z.literal(1.5),
              z.literal(2),
              z.literal(3),
              z.literal(4),
              z.literal(5),
              z.literal(6),
              z.literal(7),
              z.literal(8),
              z.literal(10),
              z.literal(15),
              z.literal(20),
              z.literal(25),
              z.literal(30),
              z.literal(40),
              z.literal(50),
              z.literal(60),
            ]),
          )
          .meta({ description: 'Clock initial time in minutes', examples: [2] }),
        clockIncrement: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(0),
              z.literal(1),
              z.literal(2),
              z.literal(3),
              z.literal(4),
              z.literal(5),
              z.literal(6),
              z.literal(7),
              z.literal(10),
              z.literal(15),
              z.literal(20),
              z.literal(25),
              z.literal(30),
              z.literal(40),
              z.literal(50),
              z.literal(60),
            ]),
          )
          .meta({ description: 'Clock increment in seconds', examples: [1] }),
        minutes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(20),
              z.literal(25),
              z.literal(30),
              z.literal(35),
              z.literal(40),
              z.literal(45),
              z.literal(50),
              z.literal(55),
              z.literal(60),
              z.literal(70),
              z.literal(80),
              z.literal(90),
              z.literal(100),
              z.literal(110),
              z.literal(120),
              z.literal(150),
              z.literal(180),
              z.literal(210),
              z.literal(240),
              z.literal(270),
              z.literal(300),
              z.literal(330),
              z.literal(360),
              z.literal(420),
              z.literal(480),
              z.literal(540),
              z.literal(600),
              z.literal(720),
            ]),
          )
          .meta({ description: 'How long the tournament lasts, in minutes', examples: [60] }),
        waitMinutes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(1),
              z.literal(2),
              z.literal(3),
              z.literal(5),
              z.literal(10),
              z.literal(15),
              z.literal(20),
              z.literal(30),
              z.literal(45),
              z.literal(60),
            ]),
          )
          .default(5)
          .meta({
            description: 'How long to wait before starting the tournament, from now, in minutes',
          })
          .exactOptional(),
        startDate: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'Timestamp (in milliseconds) to start the tournament at a given date and time. Overrides the `waitMinutes` setting',
          })
          .exactOptional(),
        variant: VariantKeySchema.exactOptional(),
        rated: z
          .stringbool()
          .default(true)
          .meta({ description: 'Games are rated and impact players ratings' })
          .exactOptional(),
        position: FromPositionFENSchema.exactOptional(),
        berserkable: z
          .stringbool()
          .default(true)
          .meta({
            description:
              'Whether the players can use berserk. Only allowed if clockIncrement <= clockTime * 2',
          })
          .exactOptional(),
        streakable: z
          .stringbool()
          .default(true)
          .meta({ description: 'After 2 wins, consecutive wins grant 4 points instead of 2.' })
          .exactOptional(),
        hasChat: z
          .stringbool()
          .default(true)
          .meta({ description: 'Whether the players can discuss in a chat' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Anything you want to tell players about the tournament' })
          .exactOptional(),
        password: z
          .string()
          .meta({ description: 'Make the tournament private, and restrict access with a password' })
          .exactOptional(),
        'conditions.minRating.rating': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(1000),
              z.literal(1100),
              z.literal(1200),
              z.literal(1300),
              z.literal(1400),
              z.literal(1500),
              z.literal(1600),
              z.literal(1700),
              z.literal(1800),
              z.literal(1900),
              z.literal(2000),
              z.literal(2100),
              z.literal(2200),
              z.literal(2300),
              z.literal(2400),
              z.literal(2500),
              z.literal(2600),
            ]),
          )
          .meta({
            description: 'Minimum rating to join. Leave empty to let everyone join the tournament.',
          })
          .exactOptional(),
        'conditions.maxRating.rating': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(2200),
              z.literal(2100),
              z.literal(2000),
              z.literal(1900),
              z.literal(1800),
              z.literal(1700),
              z.literal(1600),
              z.literal(1500),
              z.literal(1400),
              z.literal(1300),
              z.literal(1200),
              z.literal(1100),
              z.literal(1000),
              z.literal(900),
              z.literal(800),
            ]),
          )
          .meta({
            description:
              'Maximum rating to join. Based on best rating reached in the last 7 days. Leave empty to let everyone join the tournament.',
          })
          .exactOptional(),
        'conditions.nbRatedGame.nb': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(0),
              z.literal(5),
              z.literal(10),
              z.literal(15),
              z.literal(20),
              z.literal(30),
              z.literal(40),
              z.literal(50),
              z.literal(75),
              z.literal(100),
              z.literal(150),
              z.literal(200),
            ]),
          )
          .meta({ description: 'Minimum number of rated games required to join.' })
          .exactOptional(),
        'conditions.allowList': z
          .string()
          .meta({
            description:
              'Predefined list of usernames that are allowed to join, separated by commas.\nIf this list is non-empty, then usernames absent from this list will be forbidden to join.\nAdding `%titled` to the list additionally allows any titled player to join.\nExample: `thibault,german11,%titled`\n',
          })
          .exactOptional(),
        'conditions.bots': z
          .stringbool()
          .default(false)
          .meta({ description: 'Whether bots are allowed to join the tournament.' })
          .exactOptional(),
        'conditions.accountAge': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(1),
              z.literal(3),
              z.literal(7),
              z.literal(14),
              z.literal(30),
              z.literal(60),
              z.literal(90),
              z.literal(180),
              z.literal(365),
              z.literal(730),
              z.literal(1095),
            ]),
          )
          .meta({ description: 'Minium account age in days required to join.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tournament/:id/join',
    describeRoute({
      operationId: 'apiTournamentJoin',
      summary: 'Join an Arena tournament',
      description:
        'Join an Arena tournament, possibly with a password and/or a team.\nAlso unpauses if you had previously [paused](#tag/arena-tournaments/POST/api/tournament/{id}/withdraw) the tournament.\n',
      tags: ['Tournaments (Arena)'],
      security: [{ OAuth2: ['tournament:write'] }],
      responses: {
        '200': {
          description: 'The tournament was successfully joined.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(OkSchema),
              examples: { default: { $ref: '#/components/examples/arenas-joinArena.json' } },
            },
          },
        },
        '400': {
          description: 'Joining the tournament failed.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string().meta({ examples: ['hL7vMrFQ'] }) })),
    validator(
      'form',
      z.object({
        password: z
          .string()
          .meta({
            description:
              'The tournament password, if one is required.\nCan also be a [user-specific entry code](https://github.com/lichess-org/api-demo/tree/master/example/tournament-entry-code)\ngenerated and shared by the organizer.\n',
          })
          .exactOptional(),
        team: z
          .string()
          .meta({
            description: 'The team to join the tournament with, for team battle tournaments',
          })
          .exactOptional(),
        pairMeAsap: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'If the tournament is started, attempt to pair the user,\neven if they are not connected to the tournament page.\nThis expires after one minute, to avoid pairing a user who is long gone.\nYou may call "join" again to extend the waiting.\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tournament/:id/withdraw',
    describeRoute({
      operationId: 'apiTournamentWithdraw',
      summary: 'Pause or leave an Arena tournament',
      description:
        "Leave a future Arena tournament, or take a break on an ongoing Arena tournament.\nIt's possible to join again later. Points and streaks are preserved.\n",
      tags: ['Tournaments (Arena)'],
      security: [{ OAuth2: ['tournament:write'] }],
      responses: {
        '200': {
          description: 'The tournament was successfully paused or left.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(OkSchema),
              examples: {
                default: { $ref: '#/components/examples/arenas-withdrawFromArena.json' },
              },
            },
          },
        },
        '400': {
          description: 'Pausing/leaving the tournament failed.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string().meta({ examples: ['hL7vMrFQ'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tournament/:id/terminate',
    describeRoute({
      operationId: 'apiTournamentTerminate',
      summary: 'Terminate an Arena tournament',
      description: 'Terminate an Arena tournament\n',
      tags: ['Tournaments (Arena)'],
      security: [{ OAuth2: ['tournament:write'] }],
      responses: {
        '200': {
          description: 'The tournament was successfully terminated.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(OkSchema),
              examples: { default: { $ref: '#/components/examples/arenas-terminateArena.json' } },
            },
          },
        },
        '400': {
          description: 'Terminating the tournament failed.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string().meta({ examples: ['hL7vMrFQ'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tournament/team-battle/:id',
    describeRoute({
      operationId: 'apiTournamentTeamBattlePost',
      summary: 'Update a team battle',
      description:
        'Set the teams and number of leaders of a team battle.\nTo update the other attributes of a team battle, use the [tournament update endpoint](#tag/arena-tournaments/POST/api/tournament/{id}).\n',
      tags: ['Tournaments (Arena)'],
      security: [{ OAuth2: ['tournament:write'] }],
      responses: {
        '200': {
          description: 'The team battle tournament was successfully updated.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: { 'application/json': { schema: resolver(ArenaTournamentFullSchema) } },
        },
        '400': {
          description: 'The update of the team battle tournament failed.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string().length(8) })),
    validator(
      'form',
      z.object({
        teams: z
          .string()
          .meta({
            description:
              'All team IDs of the team battle, separated by commas.\nMake sure to always send the full list.\nTeams that are not in the list will be removed from the team battle.\nExample: `coders,zhigalko_sergei-fan-club,hhSwTKZv`\n',
          }),
        nbLeaders: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number team leaders per team.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tournament/:id/games',
    describeRoute({
      operationId: 'gamesByTournament',
      summary: 'Export games of an Arena tournament',
      description:
        'Download games of a tournament in PGN or [ndjson](#description/streaming-with-nd-json) format.\nGames are sorted by reverse chronological order (most recent first).\nThe game stream is throttled, depending on who is making the request:\n  - Anonymous request: 20 games per second\n  - [OAuth2 authenticated](#description/authentication) request: 30 games per second\n',
      tags: ['Tournaments (Arena)'],
      security: [],
      responses: {
        '200': {
          description: 'The list of games of an Arena tournament.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/x-chess-pgn': {
              schema: resolver(GamePgnSchema),
              examples: { pgn: { $ref: '#/components/examples/arenas-exportGamesOfArena.pgn' } },
            },
            'application/x-ndjson': {
              schema: resolver(GameJsonSchema),
              examples: {
                default: { $ref: '#/components/examples/arenas-exportGamesOfArena.json' },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        player: z.string().exactOptional(),
        moves: z.stringbool().default(true).exactOptional(),
        pgnInJson: z.stringbool().default(false).exactOptional(),
        tags: z.stringbool().default(true).exactOptional(),
        clocks: z.stringbool().default(false).exactOptional(),
        evals: z.stringbool().default(false).exactOptional(),
        accuracy: z.stringbool().default(false).exactOptional(),
        opening: z.stringbool().default(false).exactOptional(),
        division: z.stringbool().default(false).exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        accept: z
          .enum(['application/x-chess-pgn', 'application/x-ndjson'])
          .default('application/x-chess-pgn')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tournament/:id/results',
    describeRoute({
      operationId: 'resultsByTournament',
      summary: 'Get results of an Arena tournament',
      description:
        'Players of an Arena tournament, with their score and performance, sorted by rank (best first).\n**Players are streamed as [ndjson](#description/streaming-with-nd-json)**, i.e. one JSON object per line.\nIf called on an ongoing tournament, results can be inconsistent\ndue to ranking changes while the players are being streamed.\nUse on finished tournaments for guaranteed consistency.\n',
      tags: ['Tournaments (Arena)'],
      security: [],
      responses: {
        '200': {
          description: 'The results of the Arena tournament.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/x-ndjson': {
              schema: resolver(
                z.object({
                  rank: z.int(),
                  score: z.int(),
                  rating: z.int(),
                  username: z.string(),
                  performance: z.int(),
                  title: TitleSchema.exactOptional(),
                  team: z.string().exactOptional(),
                  flair: FlairSchema.exactOptional(),
                  patronColor: PatronColorSchema.exactOptional(),
                  sheet: ArenaSheetSchema.exactOptional(),
                }),
              ),
              examples: {
                default: { $ref: '#/components/examples/arenas-getResultsOfArena.json' },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        nb: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        sheet: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tournament/:id/teams',
    describeRoute({
      operationId: 'teamsByTournament',
      summary: 'Get team standing of a team battle',
      description:
        'Teams of a team battle tournament, with top players, sorted by rank (best first).\n',
      tags: ['Tournaments (Arena)'],
      security: [],
      responses: {
        '200': {
          description:
            'The list of teams of a team battle tournament, with their respective top players.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z.string(),
                  teams: z.array(
                    z.object({
                      rank: z.int(),
                      id: z.string(),
                      score: z.int(),
                      players: z.array(
                        z.object({ user: LightUserSchema, score: z.int().exactOptional() }),
                      ),
                    }),
                  ),
                }),
              ),
              examples: {
                default: { $ref: '#/components/examples/arenas-getTeamStandingOfTeamBattle.json' },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/:username/tournament/created',
    describeRoute({
      operationId: 'apiUserNameTournamentCreated',
      summary: 'Get tournaments created by a user',
      description:
        'Get all tournaments created by a given user.\nTournaments are sorted by reverse chronological order of start date (last starting first).\nTournaments are streamed as [ndjson](#description/streaming-with-nd-json).\nThe stream is throttled, depending on who is making the request:\n  - Anonymous request: 20 tournaments per second\n  - [OAuth2 authenticated](#description/authentication) request: 30 tournaments per second\n  - Authenticated, downloading your own tournaments: 50 tournaments per second\n',
      tags: ['Tournaments (Arena)'],
      security: [{ OAuth2: [] }],
      responses: {
        '200': {
          description: 'The list of tournaments created by the user.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/x-ndjson': {
              schema: resolver(ArenaTournamentSchema),
              examples: {
                default: { $ref: '#/components/examples/arenas-getTournamentsCreatedByUser.json' },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ username: z.string() })),
    validator(
      'query',
      z.object({
        nb: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        status: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(10), z.literal(20), z.literal(30)]),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/:username/tournament/played',
    describeRoute({
      operationId: 'apiUserNameTournamentPlayed',
      summary: 'Get tournaments played by a user',
      description:
        'Get all tournaments played by a given user.\nTournaments are sorted by reverse chronological order of start date (last played first).\nTournaments are streamed as [ndjson](#description/streaming-with-nd-json).\nThe stream is throttled, depending on who is making the request:\n  - Anonymous request: 20 tournaments per second\n  - [OAuth2 authenticated](#description/authentication) request: 30 tournaments per second\n  - Authenticated, downloading your own tournaments: 50 tournaments per second\n',
      tags: ['Tournaments (Arena)'],
      security: [{ OAuth2: [] }],
      responses: {
        '200': {
          description: 'The list of tournaments played by the user.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/x-ndjson': {
              schema: resolver(ArenaTournamentPlayedSchema),
              examples: {
                default: { $ref: '#/components/examples/arenas-getTournamentsPlayedByUser.json' },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ username: z.string() })),
    validator(
      'query',
      z.object({
        nb: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        performance: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/swiss/new/:teamId',
    describeRoute({
      operationId: 'apiSwissNew',
      summary: 'Create a new Swiss tournament',
      description:
        'Create a Swiss tournament for your team.\nThis endpoint mirrors the Swiss tournament form from your team pagee.\nYou can create up to 12 tournaments per day.\nAdditional restrictions:\n  - clock.limit + clock.increment > 0\n  - 15s and 0+1 variant tournaments cannot be rated\n',
      tags: ['Tournaments (Swiss)'],
      security: [{ OAuth2: ['tournament:write'] }],
      responses: {
        '200': {
          description: 'The Swiss tournament was successfully created.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(SwissTournamentSchema),
              examples: { default: { $ref: '#/components/examples/swiss-createSwiss.json' } },
            },
          },
        },
        '400': {
          description: 'The creation of the Swiss tournament failed.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ teamId: z.string() })),
    validator(
      'form',
      z.object({
        name: z
          .string()
          .min(2)
          .max(30)
          .meta({
            description: 'The tournament name. Leave empty to get a random Grandmaster name',
          })
          .exactOptional(),
        'clock.limit': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(0),
              z.literal(15),
              z.literal(30),
              z.literal(45),
              z.literal(60),
              z.literal(90),
              z.literal(120),
              z.literal(180),
              z.literal(240),
              z.literal(300),
              z.literal(360),
              z.literal(420),
              z.literal(480),
              z.literal(600),
              z.literal(900),
              z.literal(1200),
              z.literal(1500),
              z.literal(1800),
              z.literal(2400),
              z.literal(3000),
              z.literal(3600),
              z.literal(4200),
              z.literal(4800),
              z.literal(5400),
              z.literal(6000),
              z.literal(6600),
              z.literal(7200),
              z.literal(7800),
              z.literal(8400),
              z.literal(9000),
              z.literal(9600),
              z.literal(10200),
              z.literal(10800),
            ]),
          )
          .meta({ description: 'Clock initial time in seconds', examples: [300] }),
        'clock.increment': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(120),
          )
          .meta({ description: 'Clock increment in seconds', examples: [1] }),
        nbRounds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(3).max(100),
          )
          .meta({ description: 'Maximum number of rounds to play' }),
        startsAt: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'Timestamp in milliseconds to start the tournament at a given date and time. By default, it starts 10 minutes after creation.',
          })
          .exactOptional(),
        roundInterval: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(-1),
              z.literal(5),
              z.literal(10),
              z.literal(20),
              z.literal(30),
              z.literal(45),
              z.literal(60),
              z.literal(120),
              z.literal(180),
              z.literal(300),
              z.literal(600),
              z.literal(900),
              z.literal(1200),
              z.literal(1800),
              z.literal(2700),
              z.literal(3600),
              z.literal(86400),
              z.literal(172800),
              z.literal(604800),
              z.literal(99999999),
            ]),
          )
          .meta({
            description:
              'How long to wait between each round, in seconds.\nSet to 99999999 to manually schedule each round from the tournament UI.\nIf empty or -1, a sensible value is picked automatically.\n',
          })
          .exactOptional(),
        variant: VariantKeySchema.exactOptional(),
        position: SwissFromPositionFENSchema.exactOptional(),
        description: z
          .string()
          .meta({ description: 'Anything you want to tell players about the tournament' })
          .exactOptional(),
        rated: z
          .stringbool()
          .default(true)
          .meta({ description: 'Games are rated and impact players ratings' })
          .exactOptional(),
        password: z
          .string()
          .meta({ description: 'Make the tournament private and restrict access with a password.' })
          .exactOptional(),
        forbiddenPairings: z
          .string()
          .meta({
            description:
              'Usernames of players that must not play together.\nTwo usernames per line, separated by a space.\n',
          })
          .exactOptional(),
        manualPairings: z
          .string()
          .meta({
            description:
              'Manual pairings for the next round.\nTwo usernames per line, separated by a space. Example:\n```\nPlayerA PlayerB\nPlayerC PlayerD\n```\nTo give a bye (1 point) to a player instead of a pairing, add a line like so:\n```\nPlayerE 1\n```\nMissing players will be considered absent and get zero points.\n',
          })
          .exactOptional(),
        chatFor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(10), z.literal(20), z.literal(30)]),
          )
          .default(20)
          .meta({
            description:
              'Who can read and write in the chat.\n- 0  = No-one\n- 10 = Only team leaders\n- 20 = Only team members\n- 30 = All Lichess players\n',
          })
          .exactOptional(),
        'conditions.minRating.rating': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(1000),
              z.literal(1100),
              z.literal(1200),
              z.literal(1300),
              z.literal(1400),
              z.literal(1500),
              z.literal(1600),
              z.literal(1700),
              z.literal(1800),
              z.literal(1900),
              z.literal(2000),
              z.literal(2100),
              z.literal(2200),
              z.literal(2300),
              z.literal(2400),
              z.literal(2500),
              z.literal(2600),
            ]),
          )
          .meta({
            description: 'Minimum rating to join. Leave empty to let everyone join the tournament.',
          })
          .exactOptional(),
        'conditions.maxRating.rating': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(2200),
              z.literal(2100),
              z.literal(2000),
              z.literal(1900),
              z.literal(1800),
              z.literal(1700),
              z.literal(1600),
              z.literal(1500),
              z.literal(1400),
              z.literal(1300),
              z.literal(1200),
              z.literal(1100),
              z.literal(1000),
              z.literal(900),
              z.literal(800),
            ]),
          )
          .meta({
            description:
              'Maximum rating to join. Based on best rating reached in the last 7 days. Leave empty to let everyone join the tournament.',
          })
          .exactOptional(),
        'conditions.nbRatedGame.nb': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(200),
          )
          .meta({ description: 'Minimum number of rated games required to join.' })
          .exactOptional(),
        'conditions.playYourGames': z
          .stringbool()
          .default(false)
          .meta({
            description:
              "Only let players join if they have played their last swiss game.\nIf they failed to show up in a recent swiss event, they won't be able to enter yours.\nThis results in a better swiss experience for the players who actually show up.\n",
          })
          .exactOptional(),
        'conditions.allowList': z
          .string()
          .meta({
            description:
              'Predefined list of usernames that are allowed to join, separated by commas.\nIf this list is non-empty, then usernames absent from this list will be forbidden to join.\nAdding `%titled` to the list additionally allows any titled player to join.\nExample: `thibault,german11,%titled`\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/swiss/:id',
    describeRoute({
      operationId: 'swiss',
      summary: 'Get info about a Swiss tournament',
      description: 'Get detailed info about a Swiss tournament.\n',
      tags: ['Tournaments (Swiss)'],
      security: [],
      responses: {
        '200': {
          description: 'The information of the Swiss tournament.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(SwissTournamentSchema),
              examples: { default: { $ref: '#/components/examples/swiss-getSwiss.json' } },
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/swiss/:id/edit',
    describeRoute({
      operationId: 'apiSwissUpdate',
      summary: 'Update a Swiss tournament',
      description:
        'Update a Swiss tournament.\nBe mindful not to make important changes to ongoing tournaments.\nAdditional restrictions:\n  - clock.limit + clock.increment > 0\n  - 15s and 0+1 variant tournaments cannot be rated\n',
      tags: ['Tournaments (Swiss)'],
      security: [{ OAuth2: ['tournament:write'] }],
      responses: {
        '200': {
          description: 'The Swiss tournament was successfully updated.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(SwissTournamentSchema),
              examples: { default: { $ref: '#/components/examples/swiss-updateSwiss.json' } },
            },
          },
        },
        '400': {
          description: 'Updating the swiss failed.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'This user cannot update this Swiss.',
          content: { 'application/json': { schema: resolver(SwissUnauthorisedEditSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string().meta({ examples: ['hL7vMrFQ'] }) })),
    validator(
      'form',
      z.object({
        name: z
          .string()
          .min(2)
          .max(30)
          .meta({
            description: 'The tournament name. Leave empty to get a random Grandmaster name',
          })
          .exactOptional(),
        'clock.limit': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(0),
              z.literal(15),
              z.literal(30),
              z.literal(45),
              z.literal(60),
              z.literal(90),
              z.literal(120),
              z.literal(180),
              z.literal(240),
              z.literal(300),
              z.literal(360),
              z.literal(420),
              z.literal(480),
              z.literal(600),
              z.literal(900),
              z.literal(1200),
              z.literal(1500),
              z.literal(1800),
              z.literal(2400),
              z.literal(3000),
              z.literal(3600),
              z.literal(4200),
              z.literal(4800),
              z.literal(5400),
              z.literal(6000),
              z.literal(6600),
              z.literal(7200),
              z.literal(7800),
              z.literal(8400),
              z.literal(9000),
              z.literal(9600),
              z.literal(10200),
              z.literal(10800),
            ]),
          )
          .meta({ description: 'Clock initial time in seconds', examples: [300] }),
        'clock.increment': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(120),
          )
          .meta({ description: 'Clock increment in seconds', examples: [1] }),
        nbRounds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(3).max(100),
          )
          .meta({ description: 'Maximum number of rounds to play' }),
        startsAt: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'Timestamp in milliseconds to start the tournament at a given date and time. By default, it starts 10 minutes after creation.',
          })
          .exactOptional(),
        roundInterval: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(-1),
              z.literal(5),
              z.literal(10),
              z.literal(20),
              z.literal(30),
              z.literal(45),
              z.literal(60),
              z.literal(120),
              z.literal(180),
              z.literal(300),
              z.literal(600),
              z.literal(900),
              z.literal(1200),
              z.literal(1800),
              z.literal(2700),
              z.literal(3600),
              z.literal(86400),
              z.literal(172800),
              z.literal(604800),
              z.literal(99999999),
            ]),
          )
          .meta({
            description:
              'How long to wait between each round, in seconds.\nSet to 99999999 to manually schedule each round from the tournament UI, or [with the API](#tag/tournaments-swiss/POST/api/swiss/{id}/schedule-next-round).\nIf empty or -1, a sensible value is picked automatically.\n',
          })
          .exactOptional(),
        variant: VariantKeySchema.exactOptional(),
        position: SwissFromPositionFENSchema.exactOptional(),
        description: z
          .string()
          .meta({ description: 'Anything you want to tell players about the tournament' })
          .exactOptional(),
        rated: z
          .stringbool()
          .default(true)
          .meta({ description: 'Games are rated and impact players ratings' })
          .exactOptional(),
        password: z
          .string()
          .meta({ description: 'Make the tournament private and restrict access with a password.' })
          .exactOptional(),
        forbiddenPairings: z
          .string()
          .meta({
            description:
              'Usernames of players that must not play together.\nTwo usernames per line, separated by a space.\n',
          })
          .exactOptional(),
        manualPairings: z
          .string()
          .meta({
            description:
              'Manual pairings for the next round.\nTwo usernames per line, separated by a space.\nPresent players without a valid pairing will be given a bye, which is worth 1 point.\nForfeited players will get 0 points.\n',
          })
          .exactOptional(),
        chatFor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(10), z.literal(20), z.literal(30)]),
          )
          .default(20)
          .meta({
            description:
              'Who can read and write in the chat.\n- 0  = No-one\n- 10 = Only team leaders\n- 20 = Only team members\n- 30 = All Lichess players\n',
          })
          .exactOptional(),
        'conditions.minRating.rating': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(1000),
              z.literal(1100),
              z.literal(1200),
              z.literal(1300),
              z.literal(1400),
              z.literal(1500),
              z.literal(1600),
              z.literal(1700),
              z.literal(1800),
              z.literal(1900),
              z.literal(2000),
              z.literal(2100),
              z.literal(2200),
              z.literal(2300),
              z.literal(2400),
              z.literal(2500),
              z.literal(2600),
            ]),
          )
          .meta({
            description: 'Minimum rating to join. Leave empty to let everyone join the tournament.',
          })
          .exactOptional(),
        'conditions.maxRating.rating': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(2200),
              z.literal(2100),
              z.literal(2000),
              z.literal(1900),
              z.literal(1800),
              z.literal(1700),
              z.literal(1600),
              z.literal(1500),
              z.literal(1400),
              z.literal(1300),
              z.literal(1200),
              z.literal(1100),
              z.literal(1000),
              z.literal(900),
              z.literal(800),
            ]),
          )
          .meta({
            description:
              'Maximum rating to join. Based on best rating reached in the last 7 days. Leave empty to let everyone join the tournament.',
          })
          .exactOptional(),
        'conditions.nbRatedGame.nb': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(200),
          )
          .meta({ description: 'Minimum number of rated games required to join.' })
          .exactOptional(),
        'conditions.playYourGames': z
          .stringbool()
          .default(false)
          .meta({
            description:
              "Only let players join if they have played their last swiss game.\nIf they failed to show up in a recent swiss event, they won't be able to enter yours.\nThis results in a better swiss experience for the players who actually show up.\n",
          })
          .exactOptional(),
        'conditions.allowList': z
          .string()
          .meta({
            description:
              'Predefined list of usernames that are allowed to join, separated by commas.\nIf this list is non-empty, then usernames absent from this list will be forbidden to join.\nAdding `%titled` to the list additionally allows any titled player to join.\nExample: `thibault,german11,%titled`\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/swiss/:id/schedule-next-round',
    describeRoute({
      operationId: 'apiSwissScheduleNextRound',
      summary: 'Manually schedule the next round',
      description:
        'Manually schedule the next round date and time of a Swiss tournament.\nThis sets the `roundInterval` field to `99999999`, i.e. manual scheduling.\nAll further rounds will need to be manually scheduled, unless the `roundInterval` field is changed back to automatic scheduling.\n',
      tags: ['Tournaments (Swiss)'],
      security: [{ OAuth2: ['tournament:write'] }],
      responses: {
        '204': {
          description: 'The Swiss tournament was successfully updated.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
        },
        '400': {
          description: 'Updating the swiss failed.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'This user cannot update this Swiss.',
          content: { 'application/json': { schema: resolver(SwissUnauthorisedEditSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string().meta({ examples: ['hL7vMrFQ'] }) })),
    validator(
      'form',
      z.object({
        date: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'Timestamp in milliseconds to start the next round at a given date and time.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/swiss/:id/join',
    describeRoute({
      operationId: 'apiSwissJoin',
      summary: 'Join a Swiss tournament',
      description: 'Join a Swiss tournament, possibly with a password.\n',
      tags: ['Tournaments (Swiss)'],
      security: [{ OAuth2: ['tournament:write'] }],
      responses: {
        '200': {
          description: 'The tournament was successfully joined.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(OkSchema),
              examples: { default: { $ref: '#/components/examples/swiss-joinSwiss.json' } },
            },
          },
        },
        '400': {
          description: 'Joining the tournament failed.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string().meta({ examples: ['hL7vMrFQ'] }) })),
    validator(
      'form',
      z.object({
        password: z
          .string()
          .meta({ description: 'The tournament password, if one is required' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/swiss/:id/withdraw',
    describeRoute({
      operationId: 'apiSwissWithdraw',
      summary: 'Pause or leave a swiss tournament',
      description:
        "Leave a future Swiss tournament, or take a break on an ongoing Swiss tournament.\nIt's possible to join again later. Points are preserved.\n",
      tags: ['Tournaments (Swiss)'],
      security: [{ OAuth2: ['tournament:write'] }],
      responses: {
        '200': {
          description: 'The tournament was successfully paused or left.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(OkSchema),
              examples: { default: { $ref: '#/components/examples/swiss-withdrawFromSwiss.json' } },
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string().meta({ examples: ['hL7vMrFQ'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/swiss/:id/terminate',
    describeRoute({
      operationId: 'apiSwissTerminate',
      summary: 'Terminate a Swiss tournament',
      description: 'Terminate a Swiss tournament\n',
      tags: ['Tournaments (Swiss)'],
      security: [{ OAuth2: ['tournament:write'] }],
      responses: {
        '200': {
          description: 'The Swiss tournament was successfully terminated.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(OkSchema),
              examples: { default: { $ref: '#/components/examples/swiss-terminateSwiss.json' } },
            },
          },
        },
        '400': {
          description: 'Terminating the Swiss tournament failed.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string().meta({ examples: ['W5FrxusN'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/swiss/:id/games',
    describeRoute({
      operationId: 'gamesBySwiss',
      summary: 'Export games of a Swiss tournament',
      description:
        'Download games of a swiss tournament in PGN or [ndjson](#description/streaming-with-nd-json) format.\nGames are sorted by chronological order.\nThe game stream is throttled, depending on who is making the request:\n  - Anonymous request: 20 games per second\n  - [OAuth2 authenticated](#description/authentication) request: 30 games per second\n',
      tags: ['Tournaments (Swiss)'],
      security: [],
      responses: {
        '200': {
          description: 'The list of games of a Swiss tournament.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/x-chess-pgn': {
              schema: resolver(GamePgnSchema),
              examples: { pgn: { $ref: '#/components/examples/swiss-exportGamesOfSwiss.pgn' } },
            },
            'application/x-ndjson': {
              schema: resolver(GameJsonSchema),
              examples: {
                default: { $ref: '#/components/examples/swiss-exportGamesOfSwiss.json' },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        player: z.string().exactOptional(),
        moves: z.stringbool().default(true).exactOptional(),
        pgnInJson: z.stringbool().default(false).exactOptional(),
        tags: z.stringbool().default(true).exactOptional(),
        clocks: z.stringbool().default(false).exactOptional(),
        evals: z.stringbool().default(false).exactOptional(),
        accuracy: z.stringbool().default(false).exactOptional(),
        opening: z.stringbool().default(false).exactOptional(),
        division: z.stringbool().default(false).exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        accept: z
          .enum(['application/x-chess-pgn', 'application/x-ndjson'])
          .default('application/x-chess-pgn')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/swiss/:id/results',
    describeRoute({
      operationId: 'resultsBySwiss',
      summary: 'Get results of a swiss tournament',
      description:
        'Players of a swiss tournament, with their score and performance, sorted by rank (best first).\nPlayers are streamed as [ndjson](#description/streaming-with-nd-json).\nIf called on an ongoing tournament, results can be inconsistent\ndue to ranking changes while the players are being streamed.\nUse on finished tournaments for guaranteed consistency.\n',
      tags: ['Tournaments (Swiss)'],
      security: [],
      responses: {
        '200': {
          description: 'The results of a Swiss tournament.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/x-ndjson': {
              schema: resolver(
                z.object({
                  absent: z.boolean().exactOptional(),
                  rank: z.int(),
                  points: z.number(),
                  tieBreak: z.number(),
                  rating: z.int(),
                  username: z.string(),
                  title: TitleSchema.exactOptional(),
                  performance: z.int(),
                }),
              ),
              examples: { default: { $ref: '#/components/examples/swiss-getResultsOfSwiss.json' } },
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        nb: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/team/:teamId/swiss',
    describeRoute({
      operationId: 'apiTeamSwiss',
      summary: 'Get team swiss tournaments',
      description:
        'Get all swiss tournaments of a team.\nTournaments are sorted by reverse chronological order of start date (last starting first).\nTournaments are streamed as [ndjson](#description/streaming-with-nd-json).\n',
      tags: ['Teams', 'Tournaments (Swiss)'],
      security: [],
      responses: {
        '200': {
          description: 'The list of Swiss tournaments of a team.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/x-ndjson': {
              schema: resolver(SwissTournamentSchema),
              examples: {
                default: { $ref: '#/components/examples/teams-getTeamSwissTournaments.json' },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ teamId: z.string() })),
    validator(
      'query',
      z.object({
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(100)
          .exactOptional(),
        status: SwissStatusSchema.exactOptional(),
        createdBy: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/study/:studyId/:chapterId.pgn',
    describeRoute({
      operationId: 'studyChapterPgn',
      summary: 'Export one study chapter',
      description:
        'Download one study chapter in PGN format.\nIf authenticated, then all public, unlisted, and private study chapters are read.\nIf not, only public (non-unlisted) study chapters are read.\n',
      tags: ['Studies'],
      security: [{ OAuth2: ['study:read'] }],
      responses: {
        '200': {
          description: 'The chapter of the study.',
          content: {
            'application/x-chess-pgn': {
              schema: resolver(StudyPgnSchema),
              examples: {
                pgn: { $ref: '#/components/examples/studies-exportOneChapterOfStudy.pgn' },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({ studyId: z.string().length(8), chapterId: z.string().length(8) }),
    ),
    validator(
      'query',
      z.object({
        clocks: z.stringbool().default(true).exactOptional(),
        comments: z.stringbool().default(true).exactOptional(),
        variations: z.stringbool().default(true).exactOptional(),
        orientation: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/study/:studyId.pgn',
    describeRoute({
      operationId: 'studyAllChaptersPgn',
      summary: 'Export all chapters',
      description:
        'Download all chapters of a study in PGN format.\nIf authenticated, then all public, unlisted, and private study chapters are read.\nIf not, only public (non-unlisted) study chapters are read.\n',
      tags: ['Studies'],
      security: [{ OAuth2: ['study:read'] }],
      responses: {
        '200': {
          description: 'The PGN representation of the study.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
            'Last-Modified': { schema: { type: 'string' } },
          },
          content: {
            'application/x-chess-pgn': {
              schema: resolver(StudyPgnSchema),
              examples: {
                pgn: { $ref: '#/components/examples/studies-exportAllChaptersOfStudy.pgn' },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ studyId: z.string().length(8) })),
    validator(
      'query',
      z.object({
        clocks: z.stringbool().default(true).exactOptional(),
        comments: z.stringbool().default(true).exactOptional(),
        variations: z.stringbool().default(true).exactOptional(),
        orientation: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/api/study/:studyId.pgn',
    describeRoute({
      operationId: 'studyAllChaptersHead',
      summary: 'Study metadata',
      description: 'Only get the study headers, including `Last-Modified`.\n',
      tags: ['Studies'],
      security: [],
      responses: {
        '204': {
          description: 'The study headers.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
            'Last-Modified': { schema: { type: 'string' } },
          },
        },
      },
    }),
    validator('param', z.object({ studyId: z.string().length(8) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/study',
    describeRoute({
      operationId: 'apiStudyPost',
      summary: 'Create a new Study',
      description:
        'Create a [study](https://lichess.org/study), and a new empty chapter within it.\nYou can make up to 30 new studies per day.\n',
      tags: ['Studies'],
      security: [{ OAuth2: ['study:write'] }],
      responses: {
        '200': {
          description: 'The Study has been successfully created.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(z.object({ id: z.string().exactOptional() })),
              examples: { default: { $ref: '#/components/examples/studies-createStudy.json' } },
            },
          },
        },
        '400': {
          description: 'The creation of the Study failed.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'form',
      z.object({
        name: z.string().min(2).max(100).meta({ description: 'The study name.' }),
        visibility: z
          .enum(['public', 'unlisted', 'private'])
          .default('unlisted')
          .meta({
            description:
              "Who can view the study.\n* `public`: Default. Anyone can view the study, it appears on public listings\n* `unlisted`: Only people with the link can view the study, it doesn't appear on public listings\n* `private`: Only the study members can view the study\n",
          }),
        flair: FlairSchema.exactOptional(),
        computer: StudyUserSelectionSchema,
        explorer: StudyUserSelectionSchema,
        cloneable: StudyUserSelectionSchema,
        shareable: StudyUserSelectionSchema,
        chat: StudyUserSelectionSchema,
        sticky: z
          .stringbool()
          .default(true)
          .meta({ description: 'Keep everyone on the same chapter and position.' })
          .exactOptional(),
        description: z
          .stringbool()
          .default(false)
          .meta({ description: 'Add pinned study comment right under the board.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/study/:studyId/import-pgn',
    describeRoute({
      operationId: 'apiStudyImportPGN',
      summary: 'Import PGN into a study',
      description:
        'Imports arbitrary PGN into an existing [study](https://lichess.org/study). Creates a new chapter in the study.\nIf the PGN contains multiple games (separated by 2 or more newlines)\nthen multiple chapters will be created within the study.\nNote that a study can contain at most 64 chapters.\n',
      tags: ['Studies'],
      security: [{ OAuth2: ['study:write'] }],
      responses: {
        '200': {
          description: 'The chapters that were created.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(StudyImportPgnChaptersSchema),
              examples: {
                default: { $ref: '#/components/examples/studies-importPgnIntoStudy.json' },
              },
            },
          },
        },
        '400': {
          description: 'The creation of the chapter(s) failed.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ studyId: z.string() })),
    validator(
      'form',
      z.object({
        pgn: z
          .string()
          .meta({
            description:
              'PGN to import. Can contain multiple games separated by 2 or more newlines.\n',
          }),
        name: z
          .string()
          .min(1)
          .max(100)
          .meta({
            description:
              'Name of the new chapter.\nIf not specified, or if multiple chapters are created, the names will be inferred from the PGN tags.\n',
          })
          .exactOptional(),
        orientation: z
          .enum(['white', 'black'])
          .meta({
            description:
              'Board orientation.\nIf not specified, the orientation is automatically determined.\n',
          })
          .exactOptional(),
        variant: VariantKeySchema.exactOptional(),
        mode: z
          .enum(['practice', 'conceal', 'gamebook'])
          .meta({
            description:
              'Analysis mode.\nIf not specified, Normal analysis.\n* practice - Practise with Computer\n* conceal - Hide next moves\n* gamebook - Interactive lesson\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/study/:studyId/:chapterId/tags',
    describeRoute({
      operationId: 'apiStudyChapterTags',
      summary: 'Update PGN tags of a study chapter',
      description:
        "Add, update and delete the PGN tags of a study.\nBy providing a list of PGN tags in the usual PGN format, you can:\n- Add new tags if the chapter doesn't have them yet\n- Update existing chapter tags\n- Delete existing chapter tags, by providing a tag with an empty value.\n\nThe chapter keeps the tags that you don't provide.\n",
      tags: ['Studies'],
      security: [{ OAuth2: ['study:write'] }],
      responses: {
        '204': {
          description:
            'Tags updated successfully, if the chapter exists and you are authorized the update the study.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
        },
        '400': {
          description: 'The request body was invalid, such as missing or malformed PGN tag data.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({ studyId: z.string().length(8), chapterId: z.string().length(8) }),
    ),
    validator(
      'form',
      z.object({
        pgn: z
          .string()
          .meta({
            description:
              'PGN text containing the tags. Only the tags are used. Moves are just ignored.\n',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/study/:studyId/:chapterId/moves',
    describeRoute({
      operationId: 'apiStudyChapterMoves',
      summary: 'Update the moves of a study chapter',
      description: 'Replaces the moves tree of a study chapter.\nNo tags will be modified.\n',
      tags: ['Studies'],
      security: [{ OAuth2: ['study:write'] }],
      responses: {
        '204': {
          description: 'Moves updated, as the chapter exists and you are allowed to edit it.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
        },
        '400': {
          description:
            "Bad request - might be the provided study/chapter doesn't exist, or you aren't allowed to edit it, or the PGN is invalid.",
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({ studyId: z.string().length(8), chapterId: z.string().length(8) }),
    ),
    validator(
      'form',
      z.object({
        pgn: z
          .string()
          .meta({
            description:
              "PGN text containing the moves that will replace the chapter's existing moves.\nAny provided tags are ignored.\n",
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/study/by/:username/export.pgn',
    describeRoute({
      operationId: 'studyExportAllPgn',
      summary: 'Export all studies of a user',
      description:
        'Download all chapters of all studies of a user in PGN format.\nIf authenticated, then all public, unlisted, and private studies are included.\nIf not, only public (non-unlisted) studies are included.\n',
      tags: ['Studies'],
      security: [{ OAuth2: ['study:read'] }],
      responses: {
        '200': {
          description: 'The studies of the user.',
          content: {
            'application/x-chess-pgn': {
              schema: resolver(StudyPgnSchema),
              examples: {
                pgn: { $ref: '#/components/examples/studies-exportAllStudiesOfUser.pgn' },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ username: z.string() })),
    validator(
      'query',
      z.object({
        clocks: z.stringbool().default(true).exactOptional(),
        comments: z.stringbool().default(true).exactOptional(),
        variations: z.stringbool().default(true).exactOptional(),
        orientation: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/study/by/:username',
    describeRoute({
      operationId: 'studyListMetadata',
      summary: 'List studies of a user',
      description:
        'Get metadata (name and dates) of all studies of a user.\nIf authenticated, then all public, unlisted, and private studies are included.\nIf not, only public (non-unlisted) studies are included.\nStudies are streamed as [ndjson](#description/streaming-with-nd-json).\n',
      tags: ['Studies'],
      security: [{ OAuth2: ['study:read'] }],
      responses: {
        '200': {
          description: 'The list of studies.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/x-ndjson': {
              schema: resolver(StudyMetadataSchema),
              examples: {
                default: { $ref: '#/components/examples/studies-listStudiesOfUser.json' },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ username: z.string() })),
    validator('query', z.object({ topics: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/study/:studyId/:chapterId',
    describeRoute({
      operationId: 'apiStudyStudyIdChapterIdDelete',
      summary: 'Delete a study chapter',
      tags: ['Studies'],
      security: [{ OAuth2: ['study:write'] }],
      description:
        'Delete a chapter of a study you own. This is definitive.\nA study must have at least one chapter; so if you delete the last chapter,\nan empty one will be automatically created to replace it.\n',
      responses: {
        '204': {
          description: 'Chapter successfully deleted',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({ studyId: z.string().length(8), chapterId: z.string().length(8) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/broadcast',
    describeRoute({
      operationId: 'broadcastsOfficial',
      summary: 'Get official broadcasts',
      description:
        'Returns active (a round is scheduled or ongoing) official broadcasts sorted by tier. \nAfter that, returns finished broadcasts sorted by most recent sync time.\nBroadcasts are streamed as [ndjson](#description/streaming-with-nd-json).\n',
      tags: ['Broadcasts'],
      security: [],
      responses: {
        '200': {
          description: 'The list of official broadcasts.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/x-ndjson': {
              schema: resolver(BroadcastWithRoundsSchema),
              examples: {
                default: { $ref: '#/components/examples/broadcasts-getOfficialBroadcasts.json' },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        nb: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
        html: z.stringbool().exactOptional(),
        live: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/broadcast/top',
    describeRoute({
      operationId: 'broadcastsTop',
      summary: 'Get paginated top broadcast previews',
      description:
        'The same data, in the same order, as can be seen on [https://lichess.org/broadcast](/broadcast).\n',
      tags: ['Broadcasts'],
      security: [],
      responses: {
        '200': {
          description: 'Paginated top broadcast previews.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(BroadcastTopSchema),
              examples: {
                default: {
                  $ref: '#/components/examples/broadcasts-getPaginatedToBroadcastPreviews.json',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(20),
          )
          .default(1)
          .exactOptional(),
        html: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/broadcast/by/:username',
    describeRoute({
      operationId: 'broadcastsByUser',
      summary: 'Get broadcasts created by a user',
      description:
        'Get all incoming, ongoing, and finished official broadcasts.\nThe broadcasts are sorted by created date, most recent first.\n\nIf you are authenticated as the user whose broadcasts you are requesting, you will also see your private and unlisted broadcasts.\n',
      tags: ['Broadcasts'],
      security: [{ OAuth2: ['study:read'] }],
      responses: {
        '200': {
          description: 'A paginated list of the broadcasts created by a user.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  currentPage: z.int(),
                  maxPerPage: z.int(),
                  currentPageResults: z.array(BroadcastByUserSchema),
                  nbResults: z.int(),
                  previousPage: z.int().nullable(),
                  nextPage: z.int().nullable(),
                  nbPages: z.int(),
                }),
              ),
              examples: {
                default: {
                  $ref: '#/components/examples/broadcasts-getBroadcastsCreatedByUser.json',
                },
              },
            },
          },
        },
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
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        html: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/broadcast/search',
    describeRoute({
      operationId: 'broadcastsSearch',
      summary: 'Search broadcasts',
      description: 'Search across recent official broadcasts.\n',
      tags: ['Broadcasts'],
      security: [{ OAuth2: ['study:read'] }],
      responses: {
        '200': {
          description: 'Paginated top broadcast previews.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  currentPage: z.int(),
                  maxPerPage: z.int(),
                  currentPageResults: z.array(BroadcastWithLastRoundSchema),
                  previousPage: z.int().nullable(),
                  nextPage: z.int().nullable(),
                }),
              ),
              examples: {
                default: { $ref: '#/components/examples/broadcasts-searchBroadcasts.json' },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(20),
          )
          .default(1)
          .exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/broadcast/:broadcastTournamentId',
    describeRoute({
      operationId: 'broadcastTourGet',
      summary: 'Get a broadcast tournament',
      description: 'Get information about a broadcast tournament.\n',
      tags: ['Broadcasts'],
      security: [{ OAuth2: ['study:read'] }],
      responses: {
        '200': {
          description: 'The information about the broadcast tournament.',
          content: {
            'application/json': {
              schema: resolver(BroadcastWithRoundsAndFullGroupSchema),
              examples: {
                default: { $ref: '#/components/examples/broadcasts-getBroadcastTournament.json' },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ broadcastTournamentId: z.string().length(8) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/broadcast/:broadcastTournamentSlug/:broadcastRoundSlug/:broadcastRoundId',
    describeRoute({
      operationId: 'broadcastRoundGet',
      summary: 'Get a broadcast round',
      description: 'Get information about a broadcast round.\n',
      tags: ['Broadcasts'],
      security: [{ OAuth2: ['study:read'] }],
      responses: {
        '200': {
          description: 'The information about the broadcast round.',
          content: {
            'application/json': {
              schema: resolver(BroadcastRoundSchema),
              examples: {
                'Regular Scoring': {
                  $ref: '#/components/examples/broadcasts-getBroadcastRound.json',
                },
                'Custom Scoring': {
                  $ref: '#/components/examples/broadcasts-getBroadcastRoundWithCustomScoring.json',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        broadcastTournamentSlug: z.string(),
        broadcastRoundSlug: z.string(),
        broadcastRoundId: z.string().length(8),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/broadcast/round/:broadcastRoundId/reset',
    describeRoute({
      operationId: 'broadcastRoundReset',
      summary: 'Reset a broadcast round',
      description: 'Remove any games from the broadcast round and reset it to its initial state.\n',
      tags: ['Broadcasts'],
      security: [{ OAuth2: ['study:write'] }],
      responses: {
        '200': {
          description: 'The broadcast round was successfully reset.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(OkSchema),
              examples: {
                default: { $ref: '#/components/examples/broadcasts-resetBroadcastRound.json' },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ broadcastRoundId: z.string().length(8) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/broadcast/round/:broadcastRoundId/push',
    describeRoute({
      operationId: 'broadcastPush',
      summary: 'Push PGN to a broadcast round',
      description: 'Update a broadcast with new PGN.\nOnly for broadcasts without a source URL.\n',
      tags: ['Broadcasts'],
      security: [{ OAuth2: ['study:write'] }],
      responses: {
        '200': {
          description: 'The broadcast was successfully updated.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(BroadcastPgnPushSchema),
              examples: {
                default: { $ref: '#/components/examples/broadcasts-pushPgnToBroadcastRound.json' },
              },
            },
          },
        },
        '400': {
          description: 'There was a problem with the pushed PGN.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(z.object({ error: z.string().exactOptional() })),
            },
          },
        },
      },
    }),
    validator('param', z.object({ broadcastRoundId: z.string().length(8) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/stream/broadcast/round/:broadcastRoundId.pgn',
    describeRoute({
      operationId: 'broadcastStreamRoundPgn',
      summary: 'Stream an ongoing broadcast round as PGN',
      description:
        'This streaming endpoint first sends all games of a broadcast round in PGN format.\nThen, it waits for new moves to be played. As soon as it happens, the entire PGN of the game is sent to the stream.\nThe stream will also send PGNs when games are added to the round.\nThis is the best way to get updates about an ongoing round. Streaming means no polling,\nand no pollings means no latency, and minimum impact on the server.\n',
      tags: ['Broadcasts'],
      security: [{ OAuth2: ['study:read'] }],
      responses: {
        '200': {
          description:
            'The PGN representation of the round games, then the PGNs of games as they are updated.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/x-chess-pgn': {
              schema: resolver(BroadcastPgnSchema),
              examples: {
                pgn: {
                  $ref: '#/components/examples/broadcasts-streamOngoingBroadcastRoundAsPgn.pgn',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ broadcastRoundId: z.string().length(8) })),
    validator(
      'query',
      z.object({
        clocks: z.stringbool().default(true).exactOptional(),
        comments: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/stream/broadcast/tour/:broadcastTourId.pgn',
    describeRoute({
      operationId: 'broadcastStreamTourPgn',
      summary: 'Stream ongoing broadcast rounds of a tournament as PGN',
      description:
        'For a given broadcast tournament ([example](https://lichess.org/broadcast/sparkassen-chess-trophy-2026-open-a/jfEpUuzg)),\nselects all the ongoing and recently finished rounds, and sends all games of these rounds in PGN format.\nThen, it waits for new moves to be played. As soon as it happens, the entire PGN of the game is sent to the stream.\nThe stream will also send PGNs when games are added to the rounds.\nThis is the best way to get updates about an ongoing broadcast tournament across all its rounds.\nTo stream a single round, use [this endpoint instead](#tag/broadcasts/GET/api/stream/broadcast/round/{broadcastRoundId}.pgn).\n',
      tags: ['Broadcasts'],
      security: [{ OAuth2: ['study:read'] }],
      responses: {
        '200': {
          description:
            'The PGN representation of the rounds games, then the PGNs of games as they are updated.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/x-chess-pgn': {
              schema: resolver(BroadcastPgnSchema),
              examples: {
                pgn: {
                  $ref: '#/components/examples/broadcasts-streamOngoingBroadcastRoundAsPgn.pgn',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ broadcastTourId: z.string().length(8) })),
    validator(
      'query',
      z.object({
        clocks: z.stringbool().default(true).exactOptional(),
        comments: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/stream/broadcast/group/:broadcastGroupId.pgn',
    describeRoute({
      operationId: 'broadcastStreamGroupPgn',
      summary: 'Stream ongoing broadcast rounds of a group as PGN',
      description:
        'For a given broadcast group ([example](https://lichess.org/broadcast/fide-world-cadets-cup-2026/albQx5zq)),\nselects all the ongoing and recently finished rounds, and sends all games of these rounds in PGN format.\nThen, it waits for new moves to be played. As soon as it happens, the entire PGN of the game is sent to the stream.\nThe stream will also send PGNs when games are added to the rounds.\nThis is the best way to get updates about an ongoing broadcast with multiple concurrent rounds.\nTo stream a single round, use [this endpoint instead](#tag/broadcasts/GET/api/stream/broadcast/round/{broadcastRoundId}.pgn).\n',
      tags: ['Broadcasts'],
      security: [{ OAuth2: ['study:read'] }],
      responses: {
        '200': {
          description:
            'The PGN representation of the rounds games, then the PGNs of games as they are updated.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/x-chess-pgn': {
              schema: resolver(BroadcastPgnSchema),
              examples: {
                pgn: {
                  $ref: '#/components/examples/broadcasts-streamOngoingBroadcastRoundAsPgn.pgn',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ broadcastGroupId: z.string().length(8) })),
    validator(
      'query',
      z.object({
        clocks: z.stringbool().default(true).exactOptional(),
        comments: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/broadcast/round/:broadcastRoundId.pgn',
    describeRoute({
      operationId: 'broadcastRoundPgn',
      summary: 'Export one round as PGN',
      description:
        'Download all games of a single round of a broadcast tournament in PGN format.\nYou *could* poll this endpoint to get updates about a tournament, but it would be slow,\nand very inefficient.\nInstead, consider [streaming the round](#tag/broadcasts/GET/api/stream/broadcast/round/{broadcastRoundId}.pgn) to get\na new PGN every time a game is updated, in real-time.\n',
      tags: ['Broadcasts'],
      security: [{ OAuth2: ['study:read'] }],
      responses: {
        '200': {
          description: 'The PGN representation of the round.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/x-chess-pgn': {
              schema: resolver(BroadcastPgnSchema),
              examples: {
                pgn: { $ref: '#/components/examples/broadcasts-exportOneRoundAsPgn.pgn' },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ broadcastRoundId: z.string().length(8) })),
    validator(
      'query',
      z.object({
        clocks: z.stringbool().default(true).exactOptional(),
        comments: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/broadcast/:broadcastTournamentId.pgn',
    describeRoute({
      operationId: 'broadcastAllRoundsPgn',
      summary: 'Export all rounds as PGN',
      description:
        'Download all games of all rounds of a broadcast in PGN format.\nIf a `study:read` [OAuth token](#tag/OAuth) is provided,\nthe private rounds where the user is a contributor will be available.\nYou may want to [download only the games of a single round](#tag/broadcasts/GET/api/broadcast/round/{broadcastRoundId}.pgn) instead.\n\nTo get real-time updates about an ongoing tournament, please use the \n[round PGN stream](#tag/broadcasts/GET/api/stream/broadcast/round/{broadcastRoundId}.pgn) or\n[tournament PGN stream](#tag/broadcasts/GET/api/stream/broadcast/tournament/{broadcastTournamentId}.pgn) or\n[group PGN stream](#tag/broadcasts/GET/api/stream/broadcast/group/{broadcastGroupId}.pgn) endpoints instead.\n',
      tags: ['Broadcasts'],
      security: [{ OAuth2: ['study:read'] }],
      responses: {
        '200': {
          description: 'The PGN representation of the broadcast.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/x-chess-pgn': {
              schema: resolver(BroadcastPgnSchema),
              examples: {
                pgn: { $ref: '#/components/examples/broadcasts-exportAllRoundsAsPgn.pgn' },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ broadcastTournamentId: z.string().length(8) })),
    validator(
      'query',
      z.object({
        clocks: z.stringbool().default(true).exactOptional(),
        comments: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/broadcast/my-rounds',
    describeRoute({
      operationId: 'broadcastMyRoundsGet',
      summary: 'Get your broadcast rounds',
      description:
        "Stream all broadcast rounds you are a member of.\nAlso includes broadcasts rounds you did not create, but were invited to.\nAlso includes broadcasts rounds where you're a non-writing member. See the `writeable` flag in the response.\nRounds are ordered by rank, which is roughly chronological, most recent first, slightly pondered with popularity.\n",
      tags: ['Broadcasts'],
      security: [{ OAuth2: ['study:read'] }],
      responses: {
        '200': {
          description: 'The broadcast rounds with their tournament and a `study.writeable` flag.',
          content: {
            'application/x-ndjson': {
              schema: resolver(BroadcastMyRoundSchema),
              examples: {
                default: { $ref: '#/components/examples/broadcasts-getYourBroadcastRounds.json' },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        nb: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/fide/player/:playerId',
    describeRoute({
      operationId: 'fidePlayerGet',
      summary: 'Get a FIDE player',
      description: 'Get information about a FIDE player.\n',
      tags: ['FIDE'],
      security: [],
      responses: {
        '200': {
          description: 'The information about the FIDE player.',
          content: {
            'application/json': {
              schema: resolver(FIDEPlayerSchema),
              examples: {
                'example player': { $ref: '#/components/examples/fide-getFidePlayer.json' },
                'example player without all values': {
                  $ref: '#/components/examples/fide-getFidePlayer-nullYear.json',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        playerId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/fide/player/:playerId/ratings',
    describeRoute({
      operationId: 'fidePlayerRatings',
      summary: 'Get ratings history of a FIDE player',
      description: 'Historical standard, rapid and blitz ratings of a FIDE player\n',
      tags: ['FIDE'],
      security: [],
      responses: {
        '200': {
          description: 'The rating histories',
          content: {
            'application/json': {
              schema: resolver(FIDEPlayerRatingsSchema),
              examples: {
                'example player': { $ref: '#/components/examples/fide-getFidePlayerRatings.json' },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        playerId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/fide/player',
    describeRoute({
      operationId: 'fidePlayerSearch',
      summary: 'Search FIDE players',
      description: 'List of FIDE players search results for a query.\n',
      tags: ['FIDE'],
      security: [],
      responses: {
        '200': {
          description: 'The list of FIDE players.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(z.array(FIDEPlayerSchema)),
              examples: { default: { $ref: '#/components/examples/fide-searchFidePlayers.json' } },
            },
          },
        },
      },
    }),
    validator('query', z.object({ q: z.string().meta({ examples: ['Erigaisi Arjun'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/simul',
    describeRoute({
      operationId: 'apiSimul',
      summary: 'Get current simuls',
      description:
        'Get recently created, started, finished, simuls.\nCreated and finished simul lists are not exhaustives, only those with\nstrong enough host will be listed, the same filter is used to display simuls on https://lichess.org/simul.\nWhen [authenticated with OAuth2](#description/authentication), the pending list will be populated with your created, but unstarted simuls.\n',
      tags: ['Simuls'],
      security: [],
      responses: {
        '200': {
          description: 'The list of simuls.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  pending: z.array(SimulSchema).exactOptional(),
                  created: z.array(SimulSchema).exactOptional(),
                  started: z.array(SimulSchema).exactOptional(),
                  finished: z.array(SimulSchema).exactOptional(),
                }),
              ),
              examples: { default: { $ref: '#/components/examples/simuls-getCurrentSimuls.json' } },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/team/:teamId',
    describeRoute({
      operationId: 'teamShow',
      summary: 'Get a single team',
      description: 'Public info about a team. Includes the list of publicly visible leaders.',
      tags: ['Teams'],
      security: [],
      responses: {
        '200': {
          description: 'The information about the team.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(TeamSchema),
              examples: { default: { $ref: '#/components/examples/teams-getSingleTeam.json' } },
            },
          },
        },
      },
    }),
    validator('param', z.object({ teamId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/team/all',
    describeRoute({
      operationId: 'teamAll',
      summary: 'Get popular teams',
      description: 'Paginator of the most popular teams.\n',
      tags: ['Teams'],
      security: [],
      responses: {
        '200': {
          description: 'A paginated list of the most popular teams.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(TeamPaginatorJsonSchema),
              examples: { default: { $ref: '#/components/examples/teams-getPopularTeams.json' } },
            },
          },
        },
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
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/team/of/:username',
    describeRoute({
      operationId: 'teamOfUsername',
      summary: 'Teams of a player',
      description:
        'All the teams a player is a member of.\nTeams that hide their player list are only included if you also belong to the team.\n',
      tags: ['Teams'],
      security: [{ OAuth2: [] }],
      responses: {
        '200': {
          description: 'The list of teams the player is a member of.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(z.array(TeamSchema)),
              examples: { default: { $ref: '#/components/examples/teams-teamsOfPlayer.json' } },
            },
          },
        },
      },
    }),
    validator('param', z.object({ username: z.string().meta({ examples: ['thibault'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/team/search',
    describeRoute({
      operationId: 'teamSearch',
      summary: 'Search teams',
      description: 'Paginator of team search results for a keyword.\n',
      tags: ['Teams'],
      security: [],
      responses: {
        '200': {
          description: 'The paginated list of teams.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(TeamPaginatorJsonSchema),
              examples: { default: { $ref: '#/components/examples/teams-searchTeams.json' } },
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        text: z
          .string()
          .meta({ examples: ['coders'] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/team/:teamId/users',
    describeRoute({
      operationId: 'teamIdUsers',
      summary: 'Get members of a team',
      description:
        'Members are sorted by reverse chronological order of joining the team (most recent first).\nOAuth is only required if the list of members is private.\nUp to 5,000 users are streamed as [ndjson](#description/streaming-with-nd-json).\n',
      tags: ['Teams'],
      security: [{ OAuth2: ['team:read'] }],
      responses: {
        '200': {
          description: 'The list of users in the team.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/x-ndjson': {
              schema: resolver(
                z.object({
                  joinedTeamAt: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .exactOptional(),
                  id: z.string(),
                  name: z.string(),
                  flair: FlairSchema.exactOptional(),
                  title: TitleSchema.exactOptional(),
                  patron: PatronSchema.exactOptional(),
                  patronColor: PatronColorSchema.exactOptional(),
                  url: z.url().exactOptional(),
                }),
              ),
              examples: { default: { $ref: '#/components/examples/teams-getMembersOfTeam.json' } },
            },
          },
        },
      },
    }),
    validator('param', z.object({ teamId: z.string().meta({ examples: ['coders'] }) })),
    validator('query', z.object({ full: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/team/:teamId/arena',
    describeRoute({
      operationId: 'apiTeamArena',
      summary: 'Get team Arena tournaments',
      description:
        'Get all Arena tournaments relevant to a team.\nTournaments are sorted by reverse chronological order of start date (last starting first).\nTournaments are streamed as [ndjson](#description/streaming-with-nd-json).\n',
      tags: ['Teams', 'Tournaments (Arena)'],
      security: [],
      responses: {
        '200': {
          description: 'The list of Arena tournaments of a team.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/x-ndjson': {
              schema: resolver(ArenaTournamentSchema),
              examples: {
                default: { $ref: '#/components/examples/arenas-getTeamArenaTournaments.json' },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ teamId: z.string() })),
    validator(
      'query',
      z.object({
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(100)
          .exactOptional(),
        status: ArenaStatusNameSchema.exactOptional(),
        createdBy: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/team/:teamId/requests',
    describeRoute({
      operationId: 'teamRequests',
      summary: 'Get join requests',
      description: 'Get pending join requests of your team',
      tags: ['Teams'],
      security: [{ OAuth2: ['team:read'] }],
      responses: {
        '200': {
          description: 'The list of pending join requests on your team',
          content: {
            'application/json': {
              schema: resolver(z.array(TeamRequestWithUserSchema)),
              examples: { default: { $ref: '#/components/examples/teams-getJoinRequests.json' } },
            },
          },
        },
      },
    }),
    validator('param', z.object({ teamId: z.string() })),
    validator('query', z.object({ declined: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/team/:teamId/request/:userId/accept',
    describeRoute({
      operationId: 'teamRequestAccept',
      summary: 'Accept join request',
      description: "Accept someone's request to join your team",
      tags: ['Teams'],
      security: [{ OAuth2: ['team:lead'] }],
      responses: {
        '200': {
          description: 'The member has been added to the team.',
          content: {
            'application/json': {
              schema: resolver(OkSchema),
              examples: { default: { $ref: '#/components/examples/teams-acceptJoinRequest.json' } },
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        teamId: z.string().meta({ examples: ['coders'] }),
        userId: z.string().meta({ examples: ['neio'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/team/:teamId/request/:userId/decline',
    describeRoute({
      operationId: 'teamRequestDecline',
      summary: 'Decline join request',
      description: "Decline someone's request to join your team",
      tags: ['Teams'],
      security: [{ OAuth2: ['team:lead'] }],
      responses: {
        '200': {
          description: 'The join request has been declined and is no longer pending.',
          content: {
            'application/json': {
              schema: resolver(OkSchema),
              examples: {
                default: { $ref: '#/components/examples/teams-declineJoinRequest.json' },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        teamId: z.string().meta({ examples: ['coders'] }),
        userId: z.string().meta({ examples: ['neio'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/team/:teamId/kick/:userId',
    describeRoute({
      operationId: 'teamIdKickUserId',
      summary: 'Kick a user from your team',
      description: 'Kick a member out of one of your teams.\n- <https://lichess.org/team>\n',
      tags: ['Teams'],
      security: [{ OAuth2: ['team:lead'] }],
      responses: {
        '200': {
          description: 'The member has been kicked from the team.',
          content: {
            'application/json': {
              schema: resolver(OkSchema),
              examples: { default: { $ref: '#/components/examples/teams-kickFromTeam.json' } },
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        teamId: z.string().meta({ examples: ['coders'] }),
        userId: z.string().meta({ examples: ['neio'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/streamer/live',
    describeRoute({
      operationId: 'streamerLive',
      summary: 'Get live streamers',
      description:
        'Get basic info about currently streaming users.\nThis API is very fast and cheap on lichess side.\nSo you can call it quite often (like once every 5 seconds).\n',
      tags: ['Users'],
      security: [],
      responses: {
        '200': {
          description: 'The list of live streamers and their respective information.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.intersection(
                    LightUserSchema,
                    z.object({
                      stream: z
                        .object({
                          service: z.enum(['twitch', 'youtube']).exactOptional(),
                          status: z
                            .string()
                            .meta({ description: 'The stream title' })
                            .exactOptional(),
                          lang: z.string().exactOptional(),
                        })
                        .exactOptional(),
                      streamer: z
                        .object({
                          name: z.string().exactOptional(),
                          headline: z.string().exactOptional(),
                          description: z.string().exactOptional(),
                          twitch: z.url().exactOptional(),
                          youtube: z.url().exactOptional(),
                          image: z.url().exactOptional(),
                        })
                        .exactOptional(),
                    }),
                  ),
                ),
              ),
              examples: { default: { $ref: '#/components/examples/users-getLiveStreamers.json' } },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/crosstable/:user1/:user2',
    describeRoute({
      operationId: 'apiCrosstable',
      summary: 'Get crosstable',
      description:
        'Get total number of games, and current score, of any two users.\nIf the `matchup` flag is provided, and the users are currently playing, also gets the current match game number and scores.\n',
      tags: ['Users'],
      security: [],
      responses: {
        '200': {
          description: 'The crosstable of the two users.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(CrosstableSchema),
              examples: { default: { $ref: '#/components/examples/users-getCrosstable.json' } },
            },
          },
        },
      },
    }),
    validator('param', z.object({ user1: z.string(), user2: z.string() })),
    validator('query', z.object({ matchup: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/player/autocomplete',
    describeRoute({
      operationId: 'apiPlayerAutocomplete',
      summary: 'Autocomplete usernames',
      description: 'Provides autocompletion options for an incomplete username.\n',
      tags: ['Users'],
      security: [{}, { OAuth2: [] }],
      responses: {
        '200': {
          description: 'An array of players which usernames start with the provided term.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.array(z.string()),
                  z.object({ result: z.array(LightUserOnlineSchema).exactOptional() }),
                ]),
              ),
              examples: {
                'list of usernames': {
                  $ref: '#/components/examples/users-autocompleteUsernames-list.json',
                },
                'array of user objects': {
                  $ref: '#/components/examples/users-autocompleteUsernames-object.json',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        term: z.string().min(4),
        exists: z.stringbool().default(false).exactOptional(),
        object: z.stringbool().default(false).exactOptional(),
        names: z.stringbool().default(false).exactOptional(),
        friend: z.stringbool().exactOptional(),
        team: z.string().exactOptional(),
        tour: z.string().exactOptional(),
        swiss: z.string().exactOptional(),
        teacher: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/:username/note',
    describeRoute({
      operationId: 'readNote',
      summary: 'Get notes for a user',
      description: 'Get the private notes that you have added for a user.\n',
      tags: ['Users'],
      security: [{ OAuth2: [] }],
      responses: {
        '200': {
          description: 'The list of notes you have added for this user',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(z.array(UserNoteSchema)),
              examples: { default: { $ref: '#/components/examples/users-getNotesForUser.json' } },
            },
          },
        },
      },
    }),
    validator('param', z.object({ username: z.string().meta({ examples: ['thibault'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/:username/note',
    describeRoute({
      operationId: 'writeNote',
      summary: 'Add a note for a user',
      description: 'Add a private note available only to you about this account.\n',
      tags: ['Users'],
      security: [{ OAuth2: [] }],
      responses: {
        '200': {
          description: 'The note was successfully added.',
          content: {
            'application/json': {
              schema: resolver(OkSchema),
              examples: { default: { $ref: '#/components/examples/users-addNoteForUser.json' } },
            },
          },
        },
      },
    }),
    validator('param', z.object({ username: z.string().meta({ examples: ['thibault'] }) })),
    validator(
      'form',
      z.object({ text: z.string().meta({ description: 'The contents of the note' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rel/following',
    describeRoute({
      operationId: 'apiUserFollowing',
      summary: 'Get users followed by the logged in user',
      description: 'Users are streamed as [ndjson](#description/streaming-with-nd-json).\n',
      tags: ['Relations'],
      security: [{ OAuth2: ['follow:read'] }],
      responses: {
        '200': {
          description: 'The list of users followed by a user.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/x-ndjson': {
              schema: resolver(UserExtendedSchema),
              examples: {
                default: { $ref: '#/components/examples/relations-getMyFollowing.json' },
              },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rel/follow/:username',
    describeRoute({
      operationId: 'followUser',
      summary: 'Follow a player',
      description: 'Follow a player, adding them to your list of Lichess friends.\n',
      tags: ['Relations'],
      security: [{ OAuth2: ['follow:write'] }],
      responses: {
        '200': {
          description: 'The player was successfully added.',
          content: {
            'application/json': {
              schema: resolver(OkSchema),
              examples: { default: { $ref: '#/components/examples/relations-followPlayer.json' } },
            },
          },
        },
      },
    }),
    validator('param', z.object({ username: z.string().meta({ examples: ['thibault'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rel/unfollow/:username',
    describeRoute({
      operationId: 'unfollowUser',
      summary: 'Unfollow a player',
      description: 'Unfollow a player, removing them from your list of Lichess friends.\n',
      tags: ['Relations'],
      security: [{ OAuth2: ['follow:write'] }],
      responses: {
        '200': {
          description: 'The player was successfully removed.',
          content: {
            'application/json': {
              schema: resolver(OkSchema),
              examples: {
                default: { $ref: '#/components/examples/relations-unfollowPlayer.json' },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ username: z.string().meta({ examples: ['thibault'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rel/block/:username',
    describeRoute({
      operationId: 'blockUser',
      summary: 'Block a player',
      description: 'Block a player, adding them to your list of blocked Lichess users.\n',
      tags: ['Relations'],
      security: [{ OAuth2: ['follow:write'] }],
      responses: {
        '200': {
          description: 'The player was successfully added.',
          content: {
            'application/json': {
              schema: resolver(OkSchema),
              examples: { default: { $ref: '#/components/examples/relations-blockPlayer.json' } },
            },
          },
        },
      },
    }),
    validator('param', z.object({ username: z.string().meta({ examples: ['thibault'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rel/unblock/:username',
    describeRoute({
      operationId: 'unblockUser',
      summary: 'Unblock a player',
      description: 'Unblock a player, removing them from your list of blocked Lichess users.\n',
      tags: ['Relations'],
      security: [{ OAuth2: ['follow:write'] }],
      responses: {
        '200': {
          description: 'The player was successfully removed.',
          content: {
            'application/json': {
              schema: resolver(OkSchema),
              examples: { default: { $ref: '#/components/examples/relations-unblockPlayer.json' } },
            },
          },
        },
      },
    }),
    validator('param', z.object({ username: z.string().meta({ examples: ['thibault'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/stream/event',
    describeRoute({
      operationId: 'apiStreamEvent',
      summary: 'Stream incoming events',
      description:
        'Stream the events reaching a lichess user in real time as [ndjson](#description/streaming-with-nd-json).\n\nAn empty line is sent every 7 seconds for keep alive purposes.\n\nEach non-empty line is a JSON object containing a `type` field. Possible values are:\n- `gameStart` Start of a game\n- `gameFinish` Completion of a game\n- `challenge` A player sends you a challenge or you challenge someone\n- `challengeCanceled` A player cancels their challenge to you\n- `challengeDeclined` The opponent declines your challenge\n\nWhen the stream opens, all current challenges and games are sent.\n\nOnly one global event stream can be active at a time. When the stream opens, the previous one with the same access token is closed.\n',
      tags: ['Board', 'Bot'],
      security: [{ OAuth2: ['challenge:read', 'bot:play', 'board:play'] }],
      responses: {
        '200': {
          description: 'The stream of events reaching the logged in user.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/x-ndjson': {
              schema: resolver(
                z.xor([
                  GameStartEventSchema,
                  GameFinishEventSchema,
                  ChallengeEventSchema,
                  ChallengeCanceledEventSchema,
                  ChallengeDeclinedEventSchema,
                ]),
              ),
              examples: {
                GameStartEvent: { $ref: '#/components/examples/stream-gameStart.json' },
                'GameStartEvent (vs AI)': {
                  $ref: '#/components/examples/stream-gameStart-ai.json',
                },
                GameFinishEvent: { $ref: '#/components/examples/stream-gameFinish.json' },
                'GameFinishEvent (vs AI)': {
                  $ref: '#/components/examples/stream-gameFinish-ai.json',
                },
                ChallengeEvent: { $ref: '#/components/examples/stream-challenge.json' },
                ChallengeDeclinedEvent: {
                  $ref: '#/components/examples/stream-challengeDeclined.json',
                },
                ChallengeCanceledEvent: {
                  $ref: '#/components/examples/stream-challengeCanceled.json',
                },
              },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/board/seek',
    describeRoute({
      operationId: 'apiBoardSeek',
      summary: 'Create a seek',
      description:
        "Create a public seek, to start a game with a random player.\n\n### Real-time seek\n\nSpecify the `time` and `increment` clock values.\nThe response is streamed but doesn't contain any information.\n\n**Keep the connection open to keep the seek active**.\n\nIf the client closes the connection, the seek is canceled. This way, if the client terminates, the user won't be paired in a game they wouldn't play.\nWhen the seek is accepted, or expires, the server closes the connection.\n\n**Make sure to also have an [Event stream](#tag/board/GET/api/board/game/stream/{gameId}) open**, to be notified when a game starts.\nWe recommend opening the [Event stream](#tag/board/GET/api/board/game/stream/{gameId}) first, then the seek stream. This way,\nyou won't miss the game event if the seek is accepted immediately.\n\n### Correspondence seek\n\nSpecify the `days` per turn value.\nThe response is not streamed, it immediately completes with the seek ID. The seek remains active on the server until it is joined by someone.\n",
      tags: ['Board'],
      security: [{ OAuth2: ['board:play'] }],
      responses: {
        '200': {
          description: 'The seek was successfully created.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({ id: z.string() })
                  .meta({ description: 'Only happens when doing a correspondence seek.' }),
              ),
              examples: {
                default: { $ref: '#/components/examples/board-createCorrespondenceSeek.json' },
              },
            },
            'application/x-ndjson': {
              schema: resolver(
                z
                  .literal('')
                  .meta({
                    description:
                      'Only happens when doing a real-time seek.\n\nA periodic empty line until the seek is accepted by another player,\nat which point the connection closes and no data is sent.\n',
                  }),
              ),
              examples: {
                default: { $ref: '#/components/examples/board-createRealTimeSeek.json' },
              },
            },
          },
        },
        '400': {
          description: 'The creation of the seek failed.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'form',
      z.intersection(
        z.object({
          rated: z
            .stringbool()
            .default(false)
            .meta({
              description: 'Whether the game is rated and impacts players ratings.',
              examples: [true],
            })
            .exactOptional(),
          variant: VariantKeySchema.exactOptional(),
          ratingRange: z
            .string()
            .meta({
              description:
                'The rating range of potential opponents. Better left empty.\nExample: 1500-1800\n',
            })
            .exactOptional(),
        }),
        z.union([
          z.object({
            time: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number().min(0).max(180),
              )
              .meta({
                description: 'Clock initial time in minutes. Required for real-time seeks.',
                examples: [15],
              }),
            increment: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(0).max(180),
              )
              .meta({
                description: 'Clock increment in seconds. Required for real-time seeks.',
                examples: [15],
              }),
            color: ChallengeColorSchema.meta({
              description: 'The color to play. Better left empty to automatically get 50% white.',
            }).exactOptional(),
          }),
          z.object({
            days: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([
                  z.literal(1),
                  z.literal(2),
                  z.literal(3),
                  z.literal(5),
                  z.literal(7),
                  z.literal(10),
                  z.literal(14),
                ]),
              )
              .meta({ description: 'Days per turn. Required for correspondence seeks.' }),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/board/game/stream/:gameId',
    describeRoute({
      operationId: 'boardGameStream',
      summary: 'Stream Board game state',
      description:
        'Stream the state of a game being played with the Board API, as [ndjson](#description/streaming-with-nd-json).\n\nUse this endpoint to get updates about the game in real-time, with a single request.\n\nEach line is a JSON object containing a `type` field. Possible values are:\n  - `gameFull` Full game data. All values are immutable, except for the `state` field.\n  - `gameState` Current state of the game. Immutable values not included. Sent when a move is played, a draw is offered, or when the game ends.\n  - `chatLine` Chat message sent by a user in the `room` "player" or "spectator".\n  - `opponentGone` Whether the opponent has left the game, and how long before you can claim a win or draw.\n\nThe first line is always of type `gameFull`.\n\nThe server closes the stream when the game ends, or if the game has already ended.\n',
      tags: ['Board'],
      security: [{ OAuth2: ['board:play'] }],
      responses: {
        '200': {
          description: 'The stream of the game.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/x-ndjson': {
              schema: resolver(
                z.xor([
                  GameFullEventSchema,
                  GameStateEventSchema,
                  ChatLineEventSchema,
                  OpponentGoneEventSchema,
                ]),
              ),
              examples: {
                'game full': {
                  $ref: '#/components/examples/board-streamBoardGameState-gameFull.json',
                },
                'game state': {
                  $ref: '#/components/examples/board-streamBoardGameState-gameState.json',
                },
                'chat line': {
                  $ref: '#/components/examples/board-streamBoardGameState-chatLine.json',
                },
                'opponent gone': {
                  $ref: '#/components/examples/board-streamBoardGameState-opponentGone.json',
                },
              },
            },
          },
        },
        '404': {
          description: 'The game was not found.',
          content: { 'application/json': { schema: resolver(NotFoundSchema) } },
        },
      },
    }),
    validator('param', z.object({ gameId: z.string().meta({ examples: ['5IrD6Gzz'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/board/game/:gameId/move/:move',
    describeRoute({
      operationId: 'boardGameMove',
      summary: 'Make a Board move',
      description:
        'Make a move in a game being played with the Board API.\nThe move can also contain a draw offer/agreement.\n',
      tags: ['Board'],
      security: [{ OAuth2: ['board:play'] }],
      responses: {
        '200': {
          description: 'The move was successfully made.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(OkSchema),
              examples: { default: { $ref: '#/components/examples/board-makeBoardMove.json' } },
            },
          },
        },
        '400': {
          description: 'The move failed.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        gameId: z.string().meta({ examples: ['5IrD6Gzz'] }),
        move: z.string().meta({ examples: ['e2e4'] }),
      }),
    ),
    validator('query', z.object({ offeringDraw: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/board/game/:gameId/chat',
    describeRoute({
      operationId: 'boardGameChatGet',
      summary: 'Fetch the player chat',
      description:
        'Get the messages posted in the private game chat, i.e. the chat between the 2 players of the game.\n\nGames can also have a public spectator chat.\n',
      tags: ['Board'],
      security: [{ OAuth2: ['board:play'] }],
      responses: {
        '200': {
          description: 'The messages posted in the chat.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(PlayerGameChatSchema),
              examples: { default: { $ref: '#/components/examples/board-fetchPlayerChat.json' } },
            },
          },
        },
      },
    }),
    validator('param', z.object({ gameId: z.string().meta({ examples: ['5IrD6Gzz'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/board/game/:gameId/chat',
    describeRoute({
      operationId: 'boardGameChatPost',
      summary: 'Write in the chat',
      description:
        'Post a message to the player or spectator chat, in a game being played with the Board API.\n',
      tags: ['Board'],
      security: [{ OAuth2: ['board:play'] }],
      responses: {
        '200': {
          description: 'The message was successfully posted in the chat.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(OkSchema),
              examples: { default: { $ref: '#/components/examples/board-writeInChat.json' } },
            },
          },
        },
        '400': {
          description: 'The posting of the message in the chat failed.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ gameId: z.string().meta({ examples: ['5IrD6Gzz'] }) })),
    validator(
      'form',
      z.object({
        room: z.enum(['player', 'spectator']),
        text: z.string().meta({ examples: ['Thank you for the game!'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/board/game/:gameId/abort',
    describeRoute({
      operationId: 'boardGameAbort',
      summary: 'Abort a game',
      description: 'Abort a game being played with the Board API.\n',
      tags: ['Board'],
      security: [{ OAuth2: ['board:play'] }],
      responses: {
        '200': {
          description: 'The game successfully aborted.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(OkSchema),
              examples: { default: { $ref: '#/components/examples/board-abortGame.json' } },
            },
          },
        },
        '400': {
          description: 'The abortion of the game failed.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ gameId: z.string().meta({ examples: ['5IrD6Gzz'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/board/game/:gameId/resign',
    describeRoute({
      operationId: 'boardGameResign',
      summary: 'Resign a game',
      description: 'Resign a game being played with the Board API.\n',
      tags: ['Board'],
      security: [{ OAuth2: ['board:play'] }],
      responses: {
        '200': {
          description: 'The game was successfully resigned.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(OkSchema),
              examples: { default: { $ref: '#/components/examples/board-resignGame.json' } },
            },
          },
        },
        '400': {
          description: 'The resigning from the game failed.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ gameId: z.string().meta({ examples: ['5IrD6Gzz'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/board/game/:gameId/draw/:accept',
    describeRoute({
      operationId: 'boardGameDraw',
      summary: 'Handle draw offers',
      description:
        "Create/accept/decline draw offers.\n- `yes`: Offer a draw, or accept the opponent's draw offer.\n- `no`: Decline a draw offer from the opponent.\n",
      tags: ['Board'],
      security: [{ OAuth2: ['board:play'] }],
      responses: {
        '200': {
          description: 'The draw offer was successfully sent.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(OkSchema),
              examples: { default: { $ref: '#/components/examples/board-handleDrawOffer.json' } },
            },
          },
        },
        '400': {
          description: 'The draw offering failed.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        gameId: z.string().meta({ examples: ['5IrD6Gzz'] }),
        accept: z.union([z.stringbool(), z.literal('yes')]).meta({ examples: ['yes'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/board/game/:gameId/takeback/:accept',
    describeRoute({
      operationId: 'boardGameTakeback',
      summary: 'Handle takeback offers',
      description:
        "Create/accept/decline takebacks.\n- `yes`: Propose a takeback, or accept the opponent's takeback offer.\n- `no`: Decline a takeback offer from the opponent.\n",
      tags: ['Board'],
      security: [{ OAuth2: ['board:play'] }],
      responses: {
        '200': {
          description: 'The takeback offer was successfully sent.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(OkSchema),
              examples: {
                default: { $ref: '#/components/examples/board-handleTakebackOffer.json' },
              },
            },
          },
        },
        '400': {
          description: 'The takeback offering failed.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        gameId: z.string().meta({ examples: ['5IrD6Gzz'] }),
        accept: z.union([z.stringbool(), z.literal('yes')]).meta({ examples: ['yes'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/board/game/:gameId/claim-victory',
    describeRoute({
      operationId: 'boardGameClaimVictory',
      summary: 'Claim victory of a game',
      description: 'Claim victory when the opponent has left the game for a while.\n',
      tags: ['Board'],
      security: [{ OAuth2: ['board:play'] }],
      responses: {
        '200': {
          description: 'The victory was successfully claimed.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(OkSchema),
              examples: { default: { $ref: '#/components/examples/board-claimVictory.json' } },
            },
          },
        },
        '400': {
          description: 'The victory claim has failed.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ gameId: z.string().meta({ examples: ['5IrD6Gzz'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/board/game/:gameId/claim-draw',
    describeRoute({
      operationId: 'boardGameClaimDraw',
      summary: 'Claim draw of a game',
      description: 'Claim draw when the opponent has left the game for a while.\n',
      tags: ['Board'],
      security: [{ OAuth2: ['board:play'] }],
      responses: {
        '200': {
          description: 'The draw was successfully claimed.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(OkSchema),
              examples: { default: { $ref: '#/components/examples/board-claimDraw.json' } },
            },
          },
        },
        '400': {
          description: 'The draw claim has failed.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ gameId: z.string().meta({ examples: ['5IrD6Gzz'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/board/game/:gameId/berserk',
    describeRoute({
      operationId: 'boardGameBerserk',
      summary: 'Berserk a tournament game',
      description:
        'Go berserk on an arena tournament game. Halves the clock time, grants an extra point upon winning.\nOnly available in arena tournaments that allow berserk, and before each player has made a move.\n',
      tags: ['Board'],
      security: [{ OAuth2: ['board:play'] }],
      responses: {
        '200': {
          description: 'The player successfully went berserk.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: { 'application/json': { schema: resolver(OkSchema) } },
        },
        '400': {
          description: 'The berserk has failed.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ gameId: z.string().meta({ examples: ['5IrD6Gzz'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/bot/online',
    describeRoute({
      operationId: 'apiBotOnline',
      summary: 'Get online bots',
      tags: ['Bot'],
      security: [],
      description:
        'Stream the [online bot users](https://lichess.org/player/bots), as [ndjson](#description/streaming-with-nd-json).',
      responses: {
        '200': {
          description: 'The list of online bot users',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/x-ndjson': {
              schema: resolver(UserSchema),
              examples: { default: { $ref: '#/components/examples/bot-getOnlineBots.json' } },
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        nb: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(512),
          )
          .default(100)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/bot/account/upgrade',
    describeRoute({
      operationId: 'botAccountUpgrade',
      summary: 'Upgrade to Bot account',
      description:
        'Upgrade a lichess player account into a Bot account. Only Bot accounts can use the Bot API.\nThe account **cannot have played any game** before becoming a Bot account. The upgrade is **irreversible**. The account will only be able to play as a Bot.\nTo upgrade an account to Bot, use the [official lichess-bot client](https://github.com/lichess-bot-devs/lichess-bot), or follow these steps:\n- Create an [API access token](https://lichess.org/account/oauth/token/create?scopes[]=bot:play) with "Play bot moves" permission.\n- `curl -d \'\' https://lichess.org/api/bot/account/upgrade -H "Authorization: Bearer <yourTokenHere>"`\nTo know if an account has already been upgraded, use the [Get my profile API](#tag/account/GET/api/account):\nthe `title` field should be set to `BOT`.\n',
      tags: ['Bot'],
      security: [{ OAuth2: ['bot:play'] }],
      responses: {
        '200': {
          description: 'The bot account was successfully upgraded.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: { 'application/json': { schema: resolver(OkSchema) } },
        },
        '400': {
          description: 'The upgrade of the bot account failed.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/bot/game/stream/:gameId',
    describeRoute({
      operationId: 'botGameStream',
      summary: 'Stream Bot game state',
      description:
        'Stream the state of a game being played with the Bot API, as [ndjson](#description/streaming-with-nd-json).\nUse this endpoint to get updates about the game in real-time, with a single request.\nEach line is a JSON object containing a `type` field. Possible values are:\n- `gameFull` Full game data. All values are immutable, except for the `state` field.\n- `gameState` Current state of the game. Immutable values not included.\n- `chatLine` Chat message sent by a user (or the bot itself) in the `room` "player" or "spectator".\n- `opponentGone` Whether the opponent has left the game, and how long before you can claim a win or draw.\nThe first line is always of type `gameFull`.\n',
      tags: ['Bot'],
      security: [{ OAuth2: ['bot:play'] }],
      responses: {
        '200': {
          description: 'The stream of the bot game.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/x-ndjson': {
              schema: resolver(
                z.xor([
                  GameFullEventSchema,
                  GameStateEventSchema,
                  ChatLineEventSchema,
                  OpponentGoneEventSchema,
                ]),
              ),
              examples: {
                'game full': { $ref: '#/components/examples/bot-streamBotGameState-gameFull.json' },
                'game state': {
                  $ref: '#/components/examples/bot-streamBotGameState-gameState.json',
                },
                'chat line': { $ref: '#/components/examples/bot-streamBotGameState-chatLine.json' },
                'opponent gone': {
                  $ref: '#/components/examples/bot-streamBotGameState-opponentGone.json',
                },
              },
            },
          },
        },
        '404': {
          description: 'The bot game was not found.',
          content: { 'application/json': { schema: resolver(NotFoundSchema) } },
        },
      },
    }),
    validator('param', z.object({ gameId: z.string().meta({ examples: ['5IrD6Gzz'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/bot/game/:gameId/move/:move',
    describeRoute({
      operationId: 'botGameMove',
      summary: 'Make a Bot move',
      description:
        'Make a move in a game being played with the Bot API.\nThe move can also contain a draw offer/agreement.\n',
      tags: ['Bot'],
      security: [{ OAuth2: ['bot:play'] }],
      responses: {
        '200': {
          description: 'The bot move was successfully made.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(OkSchema),
              examples: { default: { $ref: '#/components/examples/bot-makeMove.json' } },
            },
          },
        },
        '400': {
          description: 'The bot move failed.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        gameId: z.string().meta({ examples: ['5IrD6Gzz'] }),
        move: z.string().meta({ examples: ['e2e4'] }),
      }),
    ),
    validator('query', z.object({ offeringDraw: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/bot/game/:gameId/chat',
    describeRoute({
      operationId: 'botGameChatGet',
      summary: 'Fetch the game chat',
      description: 'Get the messages posted in the game chat\n',
      tags: ['Bot'],
      security: [{ OAuth2: ['bot:play'] }],
      responses: {
        '200': {
          description: 'The messages posted in the chat.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(PlayerGameChatSchema),
              examples: { default: { $ref: '#/components/examples/bot-fetchGameChat.json' } },
            },
          },
        },
      },
    }),
    validator('param', z.object({ gameId: z.string().meta({ examples: ['5IrD6Gzz'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/bot/game/:gameId/chat',
    describeRoute({
      operationId: 'botGameChat',
      summary: 'Write in the chat',
      description:
        'Post a message to the player or spectator chat, in a game being played with the Bot API.\n',
      tags: ['Bot'],
      security: [{ OAuth2: ['bot:play'] }],
      responses: {
        '200': {
          description: 'The message was successfully posted in chat.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(OkSchema),
              examples: { default: { $ref: '#/components/examples/bot-writeInChat.json' } },
            },
          },
        },
        '400': {
          description: 'The posting of the  message in chat failed.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ gameId: z.string().meta({ examples: ['5IrD6Gzz'] }) })),
    validator(
      'form',
      z.object({
        room: z.enum(['player', 'spectator']),
        text: z.string().meta({ examples: ['Thank you for the game!'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/bot/game/:gameId/abort',
    describeRoute({
      operationId: 'botGameAbort',
      summary: 'Abort a game',
      description: 'Abort a game being played with the Bot API.\n',
      tags: ['Bot'],
      security: [{ OAuth2: ['bot:play'] }],
      responses: {
        '200': {
          description: 'The game was successfully aborted.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(OkSchema),
              examples: { default: { $ref: '#/components/examples/bot-abortGame.json' } },
            },
          },
        },
        '400': {
          description: 'The abortion of the game failed.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ gameId: z.string().meta({ examples: ['5IrD6Gzz'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/bot/game/:gameId/resign',
    describeRoute({
      operationId: 'botGameResign',
      summary: 'Resign a game',
      description: 'Resign a game being played with the Bot API.\n',
      tags: ['Bot'],
      security: [{ OAuth2: ['bot:play'] }],
      responses: {
        '200': {
          description: 'The game was successfully resigned from.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(OkSchema),
              examples: { default: { $ref: '#/components/examples/bot-resignGame.json' } },
            },
          },
        },
        '400': {
          description: 'Resigning the game failed.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ gameId: z.string().meta({ examples: ['5IrD6Gzz'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/bot/game/:gameId/draw/:accept',
    describeRoute({
      operationId: 'botGameDraw',
      summary: 'Handle draw offers',
      description:
        "Create/accept/decline draw offers with the Bot API.\n- `yes`: Offer a draw, or accept the opponent's draw offer.\n- `no`: Decline a draw offer from the opponent.\n",
      tags: ['Bot'],
      security: [{ OAuth2: ['bot:play'] }],
      responses: {
        '200': {
          description: 'The draw offer was successfully sent.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(OkSchema),
              examples: { default: { $ref: '#/components/examples/bot-handleDrawOffer.json' } },
            },
          },
        },
        '400': {
          description: 'The draw offering failed.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        gameId: z.string().meta({ examples: ['5IrD6Gzz'] }),
        accept: z.union([z.stringbool(), z.literal('yes')]).meta({ examples: ['yes'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/bot/game/:gameId/takeback/:accept',
    describeRoute({
      operationId: 'botGameTakeback',
      summary: 'Handle takeback offers',
      description:
        "Create/accept/decline takebacks with the Bot API.\n- `yes`: Propose a takeback, or accept the opponent's takeback offer.\n- `no`: Decline a takeback offer from the opponent.\n",
      tags: ['Bot'],
      security: [{ OAuth2: ['bot:play'] }],
      responses: {
        '200': {
          description: 'The takeback offer was successfully sent.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(OkSchema),
              examples: { default: { $ref: '#/components/examples/bot-handleTakebackOffer.json' } },
            },
          },
        },
        '400': {
          description: 'The takeback offering failed.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        gameId: z.string().meta({ examples: ['5IrD6Gzz'] }),
        accept: z.union([z.stringbool(), z.literal('yes')]).meta({ examples: ['yes'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/bot/game/:gameId/claim-victory',
    describeRoute({
      operationId: 'botGameClaimVictory',
      summary: 'Claim victory of a game',
      description: 'Claim victory when the opponent has left the game for a while.\n',
      tags: ['Bot'],
      security: [{ OAuth2: ['bot:play'] }],
      responses: {
        '200': {
          description: 'The victory was successfully claimed.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(OkSchema),
              examples: { default: { $ref: '#/components/examples/bot-claimVictory.json' } },
            },
          },
        },
        '400': {
          description: 'The victory claim has failed.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ gameId: z.string().meta({ examples: ['5IrD6Gzz'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/bot/game/:gameId/claim-draw',
    describeRoute({
      operationId: 'botGameClaimDraw',
      summary: 'Claim draw of a game',
      description: 'Claim draw when the opponent has left the game for a while.\n',
      tags: ['Bot'],
      security: [{ OAuth2: ['bot:play'] }],
      responses: {
        '200': {
          description: 'The draw was successfully claimed.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(OkSchema),
              examples: { default: { $ref: '#/components/examples/bot-claimDraw.json' } },
            },
          },
        },
        '400': {
          description: 'The draw claim has failed.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ gameId: z.string().meta({ examples: ['5IrD6Gzz'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/challenge',
    describeRoute({
      operationId: 'challengeList',
      summary: 'List your challenges',
      description: 'Get a list of challenges created by or targeted at you.\n',
      tags: ['Challenges'],
      security: [{ OAuth2: ['challenge:read'] }],
      responses: {
        '200': {
          description: 'The list of challenges created by or targeted at the logged in user.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  in: z
                    .array(ChallengeJsonSchema)
                    .meta({ description: 'Incoming challenges i.e. targeted at you' })
                    .exactOptional(),
                  out: z
                    .array(ChallengeJsonSchema)
                    .meta({ description: 'Outgoing challenges i.e. created by you' })
                    .exactOptional(),
                }),
              ),
              examples: {
                default: { $ref: '#/components/examples/challenges-listYourChallenges.json' },
              },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/challenge/:username',
    describeRoute({
      operationId: 'challengeCreate',
      summary: 'Create a challenge',
      description:
        'Challenge someone to play. The targeted player can choose to accept or decline.\nIf the challenge is accepted, you will be notified on the [event stream](#tag/board/GET/api/board/game/stream/{gameId})\nthat a new game has started. The game ID will be the same as the challenge ID.\nChallenges for realtime games (not correspondence) expire after 20s if not accepted.\nTo prevent that, use the `keepAliveStream` flag described below.\n',
      tags: ['Challenges'],
      security: [{ OAuth2: ['challenge:write', 'bot:play', 'board:play'] }],
      responses: {
        '200': {
          description: 'The challenge was successfully created.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(ChallengeJsonSchema),
              examples: {
                default: { $ref: '#/components/examples/challenges-createChallenge.json' },
              },
            },
          },
        },
        '400': {
          description: 'The creation of the challenge failed.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ username: z.string().meta({ examples: ['LeelaChess'] }) })),
    validator(
      'form',
      z.intersection(
        z.union([
          z.object({
            'clock.limit': z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(0).max(10800),
              )
              .meta({
                description:
                  'Clock initial time in seconds. If empty, a correspondence game is created. Valid values are 0, 15, 30, 45, 60, 90, and any multiple of 60 up to 10800 (3 hours).',
                examples: [300],
              }),
            'clock.increment': z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(0).max(60),
              )
              .meta({
                description:
                  'Clock increment in seconds. If empty, a correspondence game is created.',
                examples: [1],
              }),
          }),
          z.object({
            days: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([
                  z.literal(1),
                  z.literal(2),
                  z.literal(3),
                  z.literal(5),
                  z.literal(7),
                  z.literal(10),
                  z.literal(14),
                ]),
              )
              .meta({
                description:
                  'Days per move, for correspondence games. Clock settings must be omitted.',
              }),
          }),
          z.object({}),
        ]),
        z.object({
          rated: z
            .stringbool()
            .default(false)
            .meta({ description: 'Game is rated and impacts players ratings' })
            .exactOptional(),
          color: ChallengeColorSchema.default('random')
            .meta({ description: 'Which color you get to play' })
            .exactOptional(),
          variant: VariantKeySchema.exactOptional(),
          fen: FromPositionFENSchema.exactOptional(),
          keepAliveStream: z
            .stringbool()
            .meta({
              description:
                'If set, the response is streamed as [ndjson](#description/streaming-with-nd-json).\nThe challenge is kept alive until the connection is closed by the client.\nWhen the challenge is accepted, declined or canceled, a message of the form `{"done":"accepted"}` is sent,\nthen the connection is closed by the server.\nIf not set, the response is not streamed, and the challenge expires after 20s if not accepted.\n',
            })
            .exactOptional(),
          rules: z
            .enum(['noAbort', 'noRematch', 'noGiveTime', 'noClaimWin', 'noEarlyDraw'])
            .meta({
              description: 'Extra game rules separated by commas.\nExample: `noAbort,noRematch`\n',
            })
            .exactOptional(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/challenge/:challengeId/show',
    describeRoute({
      operationId: 'challengeShow',
      summary: 'Show one challenge',
      description:
        'Get details about a challenge, even if it has been recently accepted, canceled or declined.\n',
      tags: ['Challenges'],
      security: [{ OAuth2: ['challenge:read'] }],
      responses: {
        '200': {
          description: 'The challenge for that ID.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(ChallengeJsonSchema),
              examples: {
                default: { $ref: '#/components/examples/challenges-showOneChallenge.json' },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ challengeId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/challenge/:challengeId/accept',
    describeRoute({
      operationId: 'challengeAccept',
      summary: 'Accept a challenge',
      description:
        'Accept an incoming challenge.\nYou should receive a `gameStart` event on the [incoming events stream](#tag/board/GET/api/board/game/stream/{gameId}).\n',
      tags: ['Challenges'],
      security: [{ OAuth2: ['challenge:write', 'bot:play', 'board:play'] }],
      responses: {
        '200': {
          description: 'The challenge was successfully accepted.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(OkSchema),
              examples: {
                default: { $ref: '#/components/examples/challenges-acceptChallenge.json' },
              },
            },
          },
        },
        '404': {
          description: 'The challenge to accept was not found.',
          content: { 'application/json': { schema: resolver(NotFoundSchema) } },
        },
      },
    }),
    validator('param', z.object({ challengeId: z.string().meta({ examples: ['5IrD6Gzz'] }) })),
    validator('query', z.object({ color: z.enum(['white', 'black']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/challenge/:challengeId/decline',
    describeRoute({
      operationId: 'challengeDecline',
      summary: 'Decline a challenge',
      description: 'Decline an incoming challenge.\n',
      tags: ['Challenges'],
      security: [{ OAuth2: ['challenge:write', 'bot:play', 'board:play'] }],
      responses: {
        '200': {
          description: 'The challenge was successfully declined.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(OkSchema),
              examples: {
                default: { $ref: '#/components/examples/challenges-declineChallenge.json' },
              },
            },
          },
        },
        '404': {
          description: 'The challenge to decline was not found.',
          content: { 'application/json': { schema: resolver(NotFoundSchema) } },
        },
      },
    }),
    validator('param', z.object({ challengeId: z.string().meta({ examples: ['5IrD6Gzz'] }) })),
    validator(
      'form',
      z.object({
        reason: z
          .enum([
            'generic',
            'later',
            'tooFast',
            'tooSlow',
            'timeControl',
            'rated',
            'casual',
            'standard',
            'variant',
            'noBot',
            'onlyBot',
          ])
          .meta({
            description:
              "Reason the challenge was declined. Only the values listed below are accepted; any other value falls back to `generic`. The reason will be translated to the player's language.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/challenge/:challengeId/cancel',
    describeRoute({
      operationId: 'challengeCancel',
      summary: 'Cancel a challenge',
      description:
        'Cancel a challenge you sent, or aborts the game if the challenge was accepted, but the game was not yet played.\nNote that the ID of a game is the same as the ID of the challenge that created it.\nWorks for user challenges and open challenges alike.\n',
      tags: ['Challenges'],
      security: [{ OAuth2: ['challenge:write', 'bot:play', 'board:play'] }],
      responses: {
        '200': {
          description: 'The challenge was successfully cancelled.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(OkSchema),
              examples: {
                default: { $ref: '#/components/examples/challenges-cancelChallenge.json' },
              },
            },
          },
        },
        '404': {
          description: 'The challenge to cancel was not found.',
          content: { 'application/json': { schema: resolver(NotFoundSchema) } },
        },
      },
    }),
    validator('param', z.object({ challengeId: z.string().meta({ examples: ['5IrD6Gzz'] }) })),
    validator('query', z.object({ opponentToken: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/challenge/ai',
    describeRoute({
      operationId: 'challengeAi',
      summary: 'Challenge the AI',
      description:
        'Start a game with Lichess AI.\nYou will be notified on the [event stream](#tag/board/GET/api/board/game/stream/{gameId}) that a new game has started.\n',
      tags: ['Challenges'],
      security: [{ OAuth2: ['challenge:write', 'bot:play', 'board:play'] }],
      responses: {
        '201': {
          description: 'The game with Lichess AI was successfully started.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z.string().length(8).exactOptional(),
                  variant: VariantSchema.exactOptional(),
                  speed: SpeedSchema.exactOptional(),
                  perf: PerfTypeSchema.exactOptional(),
                  rated: z.boolean().exactOptional(),
                  fen: z.string().exactOptional(),
                  turns: z.int().exactOptional(),
                  source: GameSourceSchema.exactOptional(),
                  status: GameStatusSchema.exactOptional(),
                  createdAt: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .exactOptional(),
                  player: GameColorSchema.exactOptional(),
                  fullId: z.string().length(12).exactOptional(),
                }),
              ),
              examples: { default: { $ref: '#/components/examples/challenges-challengeAi.json' } },
            },
          },
        },
        '400': {
          description: 'The creation of a game with Lichess AI failed.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'form',
      z.object({
        level: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(8),
          )
          .meta({ description: 'AI strength' }),
        'clock.limit': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10800),
          )
          .meta({
            description:
              'Clock initial time in seconds. If empty, a correspondence game is created.',
            examples: [300],
          })
          .exactOptional(),
        'clock.increment': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(60),
          )
          .meta({
            description: 'Clock increment in seconds. If empty, a correspondence game is created.',
            examples: [1],
          })
          .exactOptional(),
        days: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(1),
              z.literal(2),
              z.literal(3),
              z.literal(5),
              z.literal(7),
              z.literal(10),
              z.literal(14),
            ]),
          )
          .meta({
            description: 'Days per move, for correspondence games. Clock settings must be omitted.',
          })
          .exactOptional(),
        color: ChallengeColorSchema.default('random')
          .meta({ description: 'Which color you get to play' })
          .exactOptional(),
        variant: VariantKeySchema.exactOptional(),
        fen: FromPositionFENSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/challenge/open',
    describeRoute({
      operationId: 'challengeOpen',
      summary: 'Open-ended challenge',
      description:
        'Create a challenge that any 2 players can join.\nShare the URL of the challenge. the first 2 players to click it will be paired for a game.\nThe response body also contains `whiteUrl` and `blackUrl`.\nYou can control which color each player gets by giving them these URLs,\ninstead of the main challenge URL.\nOpen challenges expire after 24h.\nIf the challenge creation is [authenticated with OAuth2](#description/authentication),\nthen you can use the [challenge cancel endpoint](#tag/challenges/POST/api/challenge/{challengeId}/cancel) to cancel it.\nTo directly pair 2 known players, use [this endpoint](#tag/bulk-pairings/GET/api/bulk-pairing) instead.\n',
      tags: ['Challenges'],
      security: [],
      responses: {
        '200': {
          description: 'The challenge was successfully created.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(ChallengeOpenJsonSchema),
              examples: {
                default: { $ref: '#/components/examples/challenges-openEndedChallenge.json' },
              },
            },
          },
        },
        '400': {
          description: 'The creation of the challenge failed.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'form',
      z.object({
        rated: z
          .stringbool()
          .default(false)
          .meta({ description: 'Game is rated and impacts players ratings' })
          .exactOptional(),
        'clock.limit': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10800),
          )
          .meta({
            description:
              'Clock initial time in seconds. If empty, a correspondence game is created.',
            examples: [300],
          })
          .exactOptional(),
        'clock.increment': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(60),
          )
          .meta({
            description: 'Clock increment in seconds. If empty, a correspondence game is created.',
            examples: [1],
          })
          .exactOptional(),
        days: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(1),
              z.literal(2),
              z.literal(3),
              z.literal(5),
              z.literal(7),
              z.literal(10),
              z.literal(14),
            ]),
          )
          .meta({ description: 'Days per turn. For correspondence challenges.' })
          .exactOptional(),
        variant: VariantKeySchema.exactOptional(),
        fen: FromPositionFENSchema.exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Optional name for the challenge, that players will see on the challenge page.',
          })
          .exactOptional(),
        rules: z
          .enum(['noRematch', 'noGiveTime', 'noClaimWin', 'noEarlyDraw', 'noAbort'])
          .meta({
            description:
              'Extra game rules separated by commas.\nExample: `noRematch,noGiveTime`\nThe `noAbort` rule is available for Lichess admins only\n',
          })
          .exactOptional(),
        users: z
          .string()
          .meta({
            description:
              'Optional pair of usernames, separated by a comma.\nIf set, only these users will be allowed to join the game.\nThe first username gets the white pieces.\nExample: `Username1,Username2`\n',
          })
          .exactOptional(),
        expiresAt: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              "Timestamp in milliseconds to expire the challenge. Defaults to 24h after creation. Can't be more than 2 weeks after creation.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/challenge/:gameId/start-clocks',
    describeRoute({
      operationId: 'challengeStartClocks',
      summary: 'Start clocks of a game',
      description:
        'Start the clocks of a game immediately, even if a player has not yet made a move.\nRequires the OAuth tokens of both players with `challenge:write` scope.\nIf the clocks have already started, the call will have no effect.\n\nFor AI games with only one player, omit the `token2` parameter.\n',
      tags: ['Challenges'],
      security: [{ OAuth2: ['challenge:write'] }],
      responses: {
        '200': {
          description: 'The clock of a game was successfully started.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(OkSchema),
              examples: { default: { $ref: '#/components/examples/challenges-startClocks.json' } },
            },
          },
        },
      },
    }),
    validator('param', z.object({ gameId: z.string().meta({ description: 'ID of the game' }) })),
    validator('query', z.object({ token1: z.string(), token2: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/bulk-pairing',
    describeRoute({
      operationId: 'bulkPairingList',
      summary: 'View your bulk pairings',
      description: 'Get a list of bulk pairings you created.\n',
      tags: ['Bulk pairings'],
      security: [{ OAuth2: ['challenge:bulk'] }],
      responses: {
        '200': {
          description: 'The list of bulk pairing the logged in user created.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(z.object({ bulks: z.array(BulkPairingSchema) })),
              examples: {
                default: { $ref: '#/components/examples/bulkPairings-listBulkPairings.json' },
              },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/bulk-pairing',
    describeRoute({
      operationId: 'bulkPairingCreate',
      summary: 'Create a bulk pairing',
      description:
        'Schedule many games at once, up to 24h in advance.\nOAuth tokens are required for all paired players, with the `challenge:write` scope.\nYou can schedule up to 500 games every 10 minutes. [Contact us](mailto:contact@lichess.org) if you need higher limits.\nIf games have a real-time clock, each player must have only one pairing.\nFor correspondence games, players can have multiple pairings within the same bulk.\n\n**The entire bulk is rejected if:**\n  - a token is missing\n  - a token is present more than once (except in correspondence)\n  - a token lacks the `challenge:write` scope\n  - a player account is closed\n  - a player is paired more than once (except in correspondence)\n  - a bulk is already scheduled to start at the same time with the same player\n  - you have 20 scheduled bulks\n  - you have 1000 scheduled games\n\nPartial bulks are never created. Either it all fails, or it all succeeds.\nWhen it fails, it does so with an error message explaining the issue.\nFailed bulks are not counted in the rate limiting, they are free.\nFix the issues, manually or programmatically, then retry to schedule the bulk.\nA successful bulk creation returns a JSON bulk document. Its ID can be used for further operations.\n',
      tags: ['Bulk pairings'],
      security: [{ OAuth2: ['challenge:bulk'] }],
      responses: {
        '200': {
          description: 'The bulk pairing has been successfully created.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(BulkPairingSchema),
              examples: {
                default: { $ref: '#/components/examples/bulkPairings-createBulkPairing.json' },
              },
            },
          },
        },
        '400': {
          description: 'The creation of the bulk pairings failed.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'form',
      z.object({
        players: z
          .string()
          .meta({
            description:
              'OAuth tokens of all the players to pair, with the syntax `tokenOfWhitePlayerInGame1:tokenOfBlackPlayerInGame1,tokenOfWhitePlayerInGame2:tokenOfBlackPlayerInGame2,...`.\nThe 2 tokens of the players of a game are separated with `:`. The first token gets the white pieces. Games are separated with `,`.\nUp to 1000 tokens can be sent, for a max of 500 games.\nEach token must be included at most once.\nExample: `token1:token2,token3:token4,token5:token6`\n',
          })
          .exactOptional(),
        'clock.limit': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10800),
          )
          .meta({ description: 'Clock initial time in seconds. Example: `600`\n' })
          .exactOptional(),
        'clock.increment': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(60),
          )
          .meta({ description: 'Clock increment in seconds. Example: `2`\n' })
          .exactOptional(),
        days: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(1),
              z.literal(2),
              z.literal(3),
              z.literal(5),
              z.literal(7),
              z.literal(10),
              z.literal(14),
            ]),
          )
          .meta({ description: 'Days per turn. For correspondence games only.' })
          .exactOptional(),
        pairAt: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'Date at which the games will be created as a Unix timestamp in milliseconds.\nUp to 7 days in the future.\nOmit, or set to current date and time, to start the games immediately.\nExample: `1612289869919`\n',
          })
          .exactOptional(),
        startClocksAt: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'Date at which the clocks will be automatically started as a Unix timestamp in milliseconds.\nUp to 7 days in the future.\nNote that the clocks can start earlier than specified, if players start making moves in the game.\nIf omitted, the clocks will not start automatically.\nExample: `1612289869919`\n',
          })
          .exactOptional(),
        rated: z
          .stringbool()
          .default(false)
          .meta({ description: 'Game is rated and impacts players ratings' })
          .exactOptional(),
        variant: VariantKeySchema.exactOptional(),
        fen: FromPositionFENSchema.exactOptional(),
        message: z
          .string()
          .default('Your game with {opponent} is ready: {game}.')
          .meta({
            description:
              'Message that will be sent to each player, when the game is created.  It is sent from your user account.\n`{opponent}` and `{game}` are placeholders that will be replaced with the opponent and the game URLs.\nYou can omit this field to send the default message,\nbut if you set your own message, it must at least contain the `{game}` placeholder.\nYou can also disable messages entirely, by setting the template to `{noMessage}`. You will then need to notify the players yourself about their games.\n',
          })
          .exactOptional(),
        rules: z
          .enum(['noAbort', 'noRematch', 'noGiveTime', 'noClaimWin', 'noEarlyDraw'])
          .meta({
            description: 'Extra game rules separated by commas.\nExample: `noAbort,noRematch`\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/bulk-pairing/:id/start-clocks',
    describeRoute({
      operationId: 'bulkPairingStartClocks',
      summary: 'Manually start clocks',
      description:
        'Immediately start all clocks of the games of a bulk pairing.\nThis overrides the `startClocksAt` value of an existing bulk pairing.\nIf the games have not yet been created (`bulk.pairAt` is in the future), then this does nothing.\nIf the clocks have already started (`bulk.startClocksAt` is in the past), then this does nothing.\n',
      tags: ['Bulk pairings'],
      security: [{ OAuth2: ['challenge:bulk'] }],
      responses: {
        '200': {
          description: 'The clocks of the games of a bulk pairing were successfully started.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(OkSchema),
              examples: {
                default: {
                  $ref: '#/components/examples/bulkPairings-startClocksOfBulkPairing.json',
                },
              },
            },
          },
        },
        '404': {
          description: 'The bulk pairing was not found.',
          content: { 'application/json': { schema: resolver(NotFoundSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ description: 'The ID of the bulk pairing', examples: ['5IrD6Gzz'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/bulk-pairing/:id',
    describeRoute({
      operationId: 'bulkPairingGet',
      summary: 'Show a bulk pairing',
      description: 'Get a single bulk pairing by its ID.\n',
      tags: ['Bulk pairings'],
      security: [{ OAuth2: ['challenge:bulk'] }],
      responses: {
        '200': {
          description: 'The bulk pairing.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(BulkPairingSchema),
              examples: {
                default: { $ref: '#/components/examples/bulkPairings-getBulkPairing.json' },
              },
            },
          },
        },
        '404': {
          description: 'The bulk pairing was not found.',
          content: { 'application/json': { schema: resolver(NotFoundSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ description: 'The ID of the bulk pairing', examples: ['5IrD6Gzz'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/bulk-pairing/:id',
    describeRoute({
      operationId: 'bulkPairingDelete',
      summary: 'Cancel a bulk pairing',
      description:
        'Cancel and delete a bulk pairing that is scheduled in the future.\nIf the games have already been created, then this does nothing.\nCanceling a bulk pairing does not refund the rate limit cost of that bulk pairing.\n',
      tags: ['Bulk pairings'],
      security: [{ OAuth2: ['challenge:bulk'] }],
      responses: {
        '200': {
          description: 'The bulk pairing was successfully deleted.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(OkSchema),
              examples: {
                default: { $ref: '#/components/examples/bulkPairings-cancelBulkPairing.json' },
              },
            },
          },
        },
        '404': {
          description: 'The bulk pairing to delete was not found.',
          content: { 'application/json': { schema: resolver(NotFoundSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ description: 'The ID of the bulk pairing', examples: ['5IrD6Gzz'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/bulk-pairing/:id/games',
    describeRoute({
      operationId: 'bulkPairingIdGamesGet',
      summary: 'Export games of a bulk pairing',
      description:
        'Download games of a bulk in PGN or [ndjson](#description/streaming-with-nd-json) format, depending on the request `Accept` header.\n',
      tags: ['Bulk pairings'],
      security: [{ OAuth2: ['challenge:bulk'] }],
      responses: {
        '200': {
          description: 'The representation of the games.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/x-chess-pgn': {
              schema: resolver(GamePgnSchema),
              examples: {
                pgn: { $ref: '#/components/examples/bulkPairings-exportGamesOfBulkPairing.pgn' },
              },
            },
            'application/x-ndjson': {
              schema: resolver(GameJsonSchema),
              examples: {
                default: {
                  $ref: '#/components/examples/bulkPairings-exportGamesOfBulkPairing.json',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ description: 'The ID of the bulk pairing', examples: ['5IrD6Gzz'] }),
      }),
    ),
    validator(
      'query',
      z.object({
        moves: z.stringbool().default(true).exactOptional(),
        pgnInJson: z.stringbool().default(false).exactOptional(),
        tags: z.stringbool().default(true).exactOptional(),
        clocks: z.stringbool().default(false).exactOptional(),
        evals: z.stringbool().default(false).exactOptional(),
        accuracy: z.stringbool().default(false).exactOptional(),
        opening: z.stringbool().default(false).exactOptional(),
        division: z.stringbool().default(false).exactOptional(),
        literate: z.stringbool().default(false).exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        accept: z
          .enum(['application/x-chess-pgn', 'application/x-ndjson'])
          .default('application/x-chess-pgn')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/round/:gameId/add-time/:seconds',
    describeRoute({
      operationId: 'roundAddTime',
      summary: 'Add time to the opponent clock',
      description:
        "Add seconds to the opponent's clock. Can be used to create games with time odds.\n",
      tags: ['Challenges'],
      security: [{ OAuth2: ['challenge:write'] }],
      responses: {
        '200': {
          description: "Time was successfully added to the opponent's clock.",
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(OkSchema),
              examples: {
                default: { $ref: '#/components/examples/challenges-addTimeToOpponent.json' },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        gameId: z.string().meta({ description: 'ID of the game' }),
        seconds: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(5).max(60),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/token/admin-challenge',
    describeRoute({
      operationId: 'adminChallengeTokens',
      summary: 'Admin challenge tokens',
      description:
        '**This endpoint can only be used by Lichess administrators. It will not work if you do not have the appropriate permissions.** Tournament organizers should instead use [OAuth](#tag/OAuth) to obtain `challenge:write` tokens from users in order to perform bulk pairing.*\nCreate and obtain `challenge:write` tokens for multiple users.\nIf a similar token already exists for a user, it is reused. This endpoint is idempotent.\n',
      tags: ['Challenges'],
      security: [{ OAuth2: ['web:mod'] }],
      responses: {
        '200': {
          description: 'The `challenge:write` tokens of each user',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(z.record(z.string(), z.string())),
              examples: {
                default: { $ref: '#/components/examples/challenges-adminChallengeTokens.json' },
              },
            },
          },
        },
        '400': {
          description: 'The creation of the tokens failed.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'form',
      z.object({
        users: z
          .string()
          .meta({
            description: 'Usernames separated with commas',
            examples: ['thibault,neio,lizen2,lizen3'],
          }),
        description: z
          .string()
          .meta({
            description: 'User visible description of the token',
            examples: ['FIDE tournament XYZ'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cloud-eval',
    describeRoute({
      operationId: 'apiCloudEval',
      summary: 'Get cloud evaluation of a position.',
      description:
        'Get the cached evaluation of a position, if available.\nOpening positions have more chances of being available. There are about 320 million positions in the database.\nUp to 5 variations may be available. Variants are supported.\nUse this endpoint to fetch a few positions here and there.\nIf you want to download a lot of positions, [get the full list](https://database.lichess.org/#evals) from our exported database.\n',
      tags: ['Analysis'],
      security: [],
      responses: {
        '200': {
          description: 'The evaluation of the position.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(CloudEvalSchema),
              examples: {
                default: { $ref: '#/components/examples/analysis-getCloudEvaluation.json' },
              },
            },
          },
        },
        '404': {
          description: 'The position was not found in the cloud evaluation database.',
          content: {
            'application/json': {
              schema: resolver(z.object({ error: z.string().exactOptional() })),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        fen: z.string(),
        multiPv: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        variant: VariantKeySchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/external-engine',
    describeRoute({
      operationId: 'apiExternalEngineList',
      summary: 'List external engines',
      tags: ['External engine'],
      security: [{ OAuth2: ['engine:read'] }],
      description:
        'Lists all external engines that have been registered for the user,\nand the credentials required to use them.\n',
      responses: {
        '200': {
          description: 'A list of external engines.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(z.array(ExternalEngineSchema)),
              examples: {
                default: { $ref: '#/components/examples/externalEngine-listExternalEngines.json' },
              },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/external-engine',
    describeRoute({
      operationId: 'apiExternalEngineCreate',
      summary: 'Create external engine',
      tags: ['External engine'],
      security: [{ OAuth2: ['engine:write'] }],
      description:
        'Registers a new external engine for the user. It can then be selected\nand used on the analysis board.\nAfter registering, the provider should start waiting for analyis requests.\n',
      responses: {
        '200': {
          description: 'The registered engine.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(ExternalEngineSchema),
              examples: {
                default: { $ref: '#/components/examples/externalEngine-createExternalEngine.json' },
              },
            },
          },
        },
      },
    }),
    validator('json', ExternalEngineRegistrationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/external-engine/:id',
    describeRoute({
      operationId: 'apiExternalEngineGet',
      summary: 'Get external engine',
      tags: ['External engine'],
      security: [{ OAuth2: ['engine:read'] }],
      description: 'Get properties and credentials of an external engine.\n',
      responses: {
        '200': {
          description: 'A registered engine.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(ExternalEngineSchema),
              examples: {
                default: { $ref: '#/components/examples/externalEngine-getExternalEngine.json' },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/external-engine/:id',
    describeRoute({
      operationId: 'apiExternalEnginePut',
      summary: 'Update external engine',
      tags: ['External engine'],
      security: [{ OAuth2: ['engine:write'] }],
      description: 'Updates the properties of an external engine.\n',
      responses: {
        '200': {
          description: 'A registered engine.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(ExternalEngineSchema),
              examples: {
                default: { $ref: '#/components/examples/externalEngine-updateExternalEngine.json' },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator('json', ExternalEngineRegistrationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/external-engine/:id',
    describeRoute({
      operationId: 'apiExternalEngineDelete',
      summary: 'Delete external engine',
      tags: ['External engine'],
      security: [{ OAuth2: ['engine:write'] }],
      description: 'Unregisters an external engine.\n',
      responses: {
        '200': {
          description: 'Engine successfully deleted',
          content: {
            'application/json': {
              schema: resolver(OkSchema),
              examples: {
                default: { $ref: '#/components/examples/externalEngine-deleteExternalEngine.json' },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/external-engine/:id/analyse',
    describeRoute({
      operationId: 'apiExternalEngineAnalyse',
      summary: 'Analyse with external engine',
      tags: ['External engine'],
      servers: [
        { url: 'https://engine.lichess.ovh' },
        { url: 'http://localhost:{port}', variables: { port: { default: '9666' } } },
      ],
      security: [],
      description:
        '**Endpoint: `https://engine.lichess.ovh/api/external-engine/{id}/analyse`**\n\nRequest analysis from an external engine.\nResponse content is streamed as [newline delimited JSON](#description/streaming-with-nd-json).\nThe properties are based on the [UCI specification](https://backscattering.de/chess/uci/#engine).\nAnalysis stops when the client goes away, the requested limit\nis reached, or the provider goes away.\n',
      responses: {
        '200': {
          description: 'Stream of analysis output',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/x-ndjson': {
              schema: resolver(
                z.object({
                  time: z
                    .int()
                    .min(0)
                    .meta({ description: 'Number of milliseconds the search has been going on' }),
                  depth: z.int().min(0).meta({ description: 'Current search depth' }),
                  nodes: z.int().min(0).meta({ description: 'Number of nodes visited so far' }),
                  pvs: z
                    .array(
                      z.object({
                        depth: z
                          .int()
                          .min(0)
                          .meta({ description: 'Current search depth of the pv' }),
                        cp: z
                          .int()
                          .meta({
                            description: "Evaluation in centi-pawns, from White's point of view",
                          })
                          .exactOptional(),
                        mate: z
                          .int()
                          .meta({
                            description:
                              "Evaluation in signed moves to mate, from White's point of view",
                          })
                          .exactOptional(),
                        moves: z
                          .array(z.string())
                          .meta({ description: 'Variation in UCI notation' }),
                      }),
                    )
                    .meta({
                      description: 'Information about up to 5 pvs, with the primary pv at index 0.',
                    }),
                }),
              ),
              examples: {
                default: {
                  $ref: '#/components/examples/externalEngine-analyseWithExternalEngine.json',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'json',
      z.object({
        clientSecret: z.string().meta({ examples: ['ees_mdF2hK0hlKGSPeC6'] }),
        work: ExternalEngineWorkSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/external-engine/work',
    describeRoute({
      operationId: 'apiExternalEngineAcquire',
      summary: 'Acquire analysis request',
      tags: ['External engine'],
      servers: [
        { url: 'https://engine.lichess.ovh' },
        { url: 'http://localhost:{port}', variables: { port: { default: '9666' } } },
      ],
      security: [],
      description:
        '**Endpoint: `https://engine.lichess.ovh/api/external-engine/work`**\n\nWait for an analysis requests to any of the external engines that\nhave been registered with the given `providerSecret`.\nUses long polling.\nAfter acquiring a request, the provider should immediately\n[start streaming the results](#tag/external-engine/POST/api/external-engine/work/{id}).\n',
      responses: {
        '200': {
          description: 'Analysis has been requested',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z.string(),
                  work: ExternalEngineWorkSchema,
                  engine: ExternalEngineSchema,
                }),
              ),
              examples: {
                default: {
                  $ref: '#/components/examples/externalEngine-acquireAnalysisRequest.json',
                },
              },
            },
          },
        },
        '204': {
          description: 'No pending analysis',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
        },
      },
    }),
    validator(
      'json',
      z.object({
        providerSecret: z.string().meta({ examples: ['Dee3uwieZei9ahpaici9bee2yahsai0K'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/external-engine/work/:id',
    describeRoute({
      operationId: 'apiExternalEngineSubmit',
      summary: 'Answer analysis request',
      tags: ['External engine'],
      servers: [
        { url: 'https://engine.lichess.ovh' },
        { url: 'http://localhost:{port}', variables: { port: { default: '9666' } } },
      ],
      security: [],
      description:
        '**Endpoint: `https://engine.lichess.ovh/api/external-engine/work/{id}`**\n\nSubmit a stream of analysis as [UCI output](https://backscattering.de/chess/uci/#engine-info).\n* The engine should always be in `UCI_Chess960` mode.\n* `UCI_AnalyseMode` enabled if available.\n* Engine produces `info` with at least:\n  - `depth`\n  - `multipv` (between 1 and 5)\n  - `score`\n  - `nodes`\n  - `time`\n  - `pv`\n* Engine finally sends `bestmove`:\n  - with a move or `(none)`\n  - optionally, with `ponder` move\n\nThe endpoint may close the connection at any time, indicating that\nthe requester has gone away and analysis should be stopped.\n',
      responses: {
        '200': {
          description: 'Thanks',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string().meta({ examples: ['aingoohiJee2sius'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/token',
    describeRoute({
      operationId: 'apiToken',
      summary: 'Obtain access token',
      tags: ['OAuth'],
      security: [],
      description: 'OAuth2 token endpoint. Exchanges an authorization code for an access token.\n',
      responses: {
        '200': {
          description: 'Access token successfully obtained.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(
                z.object({ token_type: z.string(), access_token: z.string(), expires_in: z.int() }),
              ),
            },
          },
        },
        '400': {
          description: 'Failed to obtain access token.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: { 'application/json': { schema: resolver(OAuthErrorSchema) } },
        },
      },
    }),
    validator(
      'form',
      z.object({
        grant_type: z
          .literal('authorization_code')
          .meta({ examples: ['authorization_code'] })
          .exactOptional(),
        code: z
          .string()
          .meta({
            description:
              'The authorization code that was sent in the `code` parameter to your `redirect_uri`.',
            examples: ['liu_iS1uOZg99Htmo58ex2jKgYziUfzsnAl0'],
          })
          .exactOptional(),
        code_verifier: z
          .string()
          .meta({
            description:
              'A `code_challenge` was used to request the authorization code. This must be the `code_verifier` it was derived from.',
            examples: [
              'Ry1rbGdOMTQtUjhOc0lmTnFKak1LTHV0NjlRMll2aXYtTThkQnlJRkRpaGwyQjh0ZDNFdzFPSG9KUlY4M1NrRzJ5ZHhUdjVZR08zLTZOT3dCN2xLfjZOXzU2WHk4SENP',
            ],
          })
          .exactOptional(),
        redirect_uri: z
          .string()
          .meta({
            description: 'Must match the `redirect_uri` used to request the authorization code.',
            examples: ['http://example.com/'],
          })
          .exactOptional(),
        client_id: z
          .string()
          .meta({
            description: 'Must match the `client_id` used to request the authorization code.',
            examples: ['example.com'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/token',
    describeRoute({
      operationId: 'apiTokenDelete',
      summary: 'Revoke access token',
      description: 'Revokes the access token sent as Bearer for this request.',
      tags: ['OAuth'],
      security: [{ OAuth2: [] }],
      responses: {
        '204': {
          description: 'Access token revoked.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/token/test',
    describeRoute({
      operationId: 'tokenTest',
      summary: 'Test multiple OAuth tokens',
      description:
        'For up to 1000 OAuth tokens,\nreturns their associated user ID and scopes,\nor `null` if the token is invalid.\nThe method is `POST` so a longer list of tokens can be sent in the request body.\n',
      tags: ['OAuth'],
      security: [],
      responses: {
        '200': {
          description: 'The representation of the OAuth tokens.',
          content: {
            'application/json': {
              schema: resolver(
                z.record(
                  z.string(),
                  z.xor([
                    z.object({
                      userId: z.string().exactOptional(),
                      scopes: z
                        .string()
                        .meta({
                          description:
                            'Comma-separated list of scopes. Empty string if the token has no scopes.',
                        })
                        .exactOptional(),
                      expires: z
                        .int()
                        .nullable()
                        .meta({
                          description:
                            'Unix-timestamp in milliseconds or null if the token never expires.',
                        })
                        .exactOptional(),
                    }),
                    z.null(),
                  ]),
                ),
              ),
              examples: {
                default: { $ref: '#/components/examples/oauth-testMultipleOauthTokens.json' },
              },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
