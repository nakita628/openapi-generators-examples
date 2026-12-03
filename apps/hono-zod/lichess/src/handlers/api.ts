import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  FlairSchema,
  PerfTypeSchema,
  VariantKeySchema,
  PuzzleBatchSolveRequestSchema,
  FromPositionFENSchema,
  SwissFromPositionFENSchema,
  SwissStatusSchema,
  StudyUserSelectionSchema,
  ArenaStatusNameSchema,
  ChallengeColorSchema,
  ExternalEngineRegistrationSchema,
  ExternalEngineWorkSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/users/status',
    sValidator(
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
  .get('/api/player', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/player/top/:nb/:perfType',
    sValidator(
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
    sValidator('param', z.object({ username: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/:username/perf/:perf',
    sValidator('param', z.object({ username: z.string(), perf: PerfTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/:username/activity',
    sValidator('param', z.object({ username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/puzzle/daily', (c) => { throw new Error('Not implemented') })
  .get('/api/puzzle/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/puzzle/next',
    sValidator(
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
    sValidator('param', z.object({ angle: z.string().meta({ examples: ['mix'] }) })),
    sValidator(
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
    sValidator('param', z.object({ angle: z.string().meta({ examples: ['mix'] }) })),
    sValidator(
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
    sValidator('json', PuzzleBatchSolveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/puzzle/activity',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ username: z.string() })),
    sValidator(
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
  .post('/api/racer', (c) => { throw new Error('Not implemented') })
  .get('/api/racer/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/users',
    sValidator(
      'query',
      z.object({
        profile: z.stringbool().default(true).exactOptional(),
        rank: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/account', (c) => { throw new Error('Not implemented') })
  .get('/api/account/email', (c) => { throw new Error('Not implemented') })
  .get('/api/account/preferences', (c) => { throw new Error('Not implemented') })
  .get('/api/account/kid', (c) => { throw new Error('Not implemented') })
  .post('/api/account/kid', sValidator('query', z.object({ v: z.stringbool() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/game/:gameId/chat',
    sValidator('param', z.object({ gameId: z.string().meta({ examples: ['5IrD6Gzz'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/:username/current-game',
    sValidator('param', z.object({ username: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ username: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'query',
      z.object({ withCurrentGames: z.stringbool().default(false).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/stream/games/:streamId',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ id: z.string().meta({ examples: ['LuGQwhBb'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/import',
    sValidator(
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
  .get('/api/games/export/imports', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/games/export/bookmarks',
    sValidator(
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
    sValidator(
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
  .get('/api/version', (c) => { throw new Error('Not implemented') })
  .get('/api/tv/channels', (c) => { throw new Error('Not implemented') })
  .get('/api/tv/feed', (c) => { throw new Error('Not implemented') })
  .get('/api/tv/:channel/feed', sValidator('param', z.object({ channel: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/tv/:channel',
    sValidator('param', z.object({ channel: z.string() })),
    sValidator(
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
    sValidator(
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
  .get('/api/tournament', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/tournament',
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ id: z.string().meta({ examples: ['hL7vMrFQ'] }) })),
    sValidator(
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
    sValidator('param', z.object({ id: z.string().meta({ examples: ['hL7vMrFQ'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tournament/:id/terminate',
    sValidator('param', z.object({ id: z.string().meta({ examples: ['hL7vMrFQ'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tournament/team-battle/:id',
    sValidator('param', z.object({ id: z.string().length(8) })),
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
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
  .get('/api/tournament/:id/teams', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/user/:username/tournament/created',
    sValidator('param', z.object({ username: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ username: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ teamId: z.string() })),
    sValidator(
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
  .get('/api/swiss/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/swiss/:id/edit',
    sValidator('param', z.object({ id: z.string().meta({ examples: ['hL7vMrFQ'] }) })),
    sValidator(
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
    sValidator('param', z.object({ id: z.string().meta({ examples: ['hL7vMrFQ'] }) })),
    sValidator(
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
    sValidator('param', z.object({ id: z.string().meta({ examples: ['hL7vMrFQ'] }) })),
    sValidator(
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
    sValidator('param', z.object({ id: z.string().meta({ examples: ['hL7vMrFQ'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/swiss/:id/terminate',
    sValidator('param', z.object({ id: z.string().meta({ examples: ['W5FrxusN'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/swiss/:id/games',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ teamId: z.string() })),
    sValidator(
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
    sValidator(
      'param',
      z.object({ studyId: z.string().length(8), chapterId: z.string().length(8) }),
    ),
    sValidator(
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
    sValidator('param', z.object({ studyId: z.string().length(8) })),
    sValidator(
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
    sValidator('param', z.object({ studyId: z.string().length(8) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/study',
    sValidator(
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
    sValidator('param', z.object({ studyId: z.string() })),
    sValidator(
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
    sValidator(
      'param',
      z.object({ studyId: z.string().length(8), chapterId: z.string().length(8) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ studyId: z.string().length(8), chapterId: z.string().length(8) }),
    ),
    sValidator(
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
    sValidator('param', z.object({ username: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ username: z.string() })),
    sValidator('query', z.object({ topics: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/study/:studyId/:chapterId',
    sValidator(
      'param',
      z.object({ studyId: z.string().length(8), chapterId: z.string().length(8) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/broadcast',
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ username: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ broadcastTournamentId: z.string().length(8) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/broadcast/:broadcastTournamentSlug/:broadcastRoundSlug/:broadcastRoundId',
    sValidator(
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
    sValidator('param', z.object({ broadcastRoundId: z.string().length(8) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/broadcast/round/:broadcastRoundId/push',
    sValidator('param', z.object({ broadcastRoundId: z.string().length(8) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/stream/broadcast/round/:broadcastRoundId.pgn',
    sValidator('param', z.object({ broadcastRoundId: z.string().length(8) })),
    sValidator(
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
    sValidator('param', z.object({ broadcastTourId: z.string().length(8) })),
    sValidator(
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
    sValidator('param', z.object({ broadcastGroupId: z.string().length(8) })),
    sValidator(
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
    sValidator('param', z.object({ broadcastRoundId: z.string().length(8) })),
    sValidator(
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
    sValidator('param', z.object({ broadcastTournamentId: z.string().length(8) })),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('query', z.object({ q: z.string().meta({ examples: ['Erigaisi Arjun'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/simul', (c) => { throw new Error('Not implemented') })
  .get('/api/team/:teamId', sValidator('param', z.object({ teamId: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/team/all',
    sValidator(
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
    sValidator('param', z.object({ username: z.string().meta({ examples: ['thibault'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/team/search',
    sValidator(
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
    sValidator('param', z.object({ teamId: z.string().meta({ examples: ['coders'] }) })),
    sValidator('query', z.object({ full: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/team/:teamId/arena',
    sValidator('param', z.object({ teamId: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ teamId: z.string() })),
    sValidator('query', z.object({ declined: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/team/:teamId/request/:userId/accept',
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        teamId: z.string().meta({ examples: ['coders'] }),
        userId: z.string().meta({ examples: ['neio'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/streamer/live', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/crosstable/:user1/:user2',
    sValidator('param', z.object({ user1: z.string(), user2: z.string() })),
    sValidator('query', z.object({ matchup: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/player/autocomplete',
    sValidator(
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
    sValidator('param', z.object({ username: z.string().meta({ examples: ['thibault'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/:username/note',
    sValidator('param', z.object({ username: z.string().meta({ examples: ['thibault'] }) })),
    sValidator(
      'form',
      z.object({ text: z.string().meta({ description: 'The contents of the note' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/rel/following', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/rel/follow/:username',
    sValidator('param', z.object({ username: z.string().meta({ examples: ['thibault'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rel/unfollow/:username',
    sValidator('param', z.object({ username: z.string().meta({ examples: ['thibault'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rel/block/:username',
    sValidator('param', z.object({ username: z.string().meta({ examples: ['thibault'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rel/unblock/:username',
    sValidator('param', z.object({ username: z.string().meta({ examples: ['thibault'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/stream/event', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/board/seek',
    sValidator(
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
    sValidator('param', z.object({ gameId: z.string().meta({ examples: ['5IrD6Gzz'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/board/game/:gameId/move/:move',
    sValidator(
      'param',
      z.object({
        gameId: z.string().meta({ examples: ['5IrD6Gzz'] }),
        move: z.string().meta({ examples: ['e2e4'] }),
      }),
    ),
    sValidator('query', z.object({ offeringDraw: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/board/game/:gameId/chat',
    sValidator('param', z.object({ gameId: z.string().meta({ examples: ['5IrD6Gzz'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/board/game/:gameId/chat',
    sValidator('param', z.object({ gameId: z.string().meta({ examples: ['5IrD6Gzz'] }) })),
    sValidator(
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
    sValidator('param', z.object({ gameId: z.string().meta({ examples: ['5IrD6Gzz'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/board/game/:gameId/resign',
    sValidator('param', z.object({ gameId: z.string().meta({ examples: ['5IrD6Gzz'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/board/game/:gameId/draw/:accept',
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ gameId: z.string().meta({ examples: ['5IrD6Gzz'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/board/game/:gameId/claim-draw',
    sValidator('param', z.object({ gameId: z.string().meta({ examples: ['5IrD6Gzz'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/board/game/:gameId/berserk',
    sValidator('param', z.object({ gameId: z.string().meta({ examples: ['5IrD6Gzz'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/bot/online',
    sValidator(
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
  .post('/api/bot/account/upgrade', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/bot/game/stream/:gameId',
    sValidator('param', z.object({ gameId: z.string().meta({ examples: ['5IrD6Gzz'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/bot/game/:gameId/move/:move',
    sValidator(
      'param',
      z.object({
        gameId: z.string().meta({ examples: ['5IrD6Gzz'] }),
        move: z.string().meta({ examples: ['e2e4'] }),
      }),
    ),
    sValidator('query', z.object({ offeringDraw: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/bot/game/:gameId/chat',
    sValidator('param', z.object({ gameId: z.string().meta({ examples: ['5IrD6Gzz'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/bot/game/:gameId/chat',
    sValidator('param', z.object({ gameId: z.string().meta({ examples: ['5IrD6Gzz'] }) })),
    sValidator(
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
    sValidator('param', z.object({ gameId: z.string().meta({ examples: ['5IrD6Gzz'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/bot/game/:gameId/resign',
    sValidator('param', z.object({ gameId: z.string().meta({ examples: ['5IrD6Gzz'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/bot/game/:gameId/draw/:accept',
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ gameId: z.string().meta({ examples: ['5IrD6Gzz'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/bot/game/:gameId/claim-draw',
    sValidator('param', z.object({ gameId: z.string().meta({ examples: ['5IrD6Gzz'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/challenge', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/challenge/:username',
    sValidator('param', z.object({ username: z.string().meta({ examples: ['LeelaChess'] }) })),
    sValidator(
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
    sValidator('param', z.object({ challengeId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/challenge/:challengeId/accept',
    sValidator('param', z.object({ challengeId: z.string().meta({ examples: ['5IrD6Gzz'] }) })),
    sValidator('query', z.object({ color: z.enum(['white', 'black']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/challenge/:challengeId/decline',
    sValidator('param', z.object({ challengeId: z.string().meta({ examples: ['5IrD6Gzz'] }) })),
    sValidator(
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
    sValidator('param', z.object({ challengeId: z.string().meta({ examples: ['5IrD6Gzz'] }) })),
    sValidator('query', z.object({ opponentToken: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/challenge/ai',
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ gameId: z.string().meta({ description: 'ID of the game' }) })),
    sValidator('query', z.object({ token1: z.string(), token2: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/bulk-pairing', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/bulk-pairing',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ description: 'The ID of the bulk pairing', examples: ['5IrD6Gzz'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/bulk-pairing/:id',
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ description: 'The ID of the bulk pairing', examples: ['5IrD6Gzz'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/bulk-pairing/:id',
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ description: 'The ID of the bulk pairing', examples: ['5IrD6Gzz'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/bulk-pairing/:id/games',
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ description: 'The ID of the bulk pairing', examples: ['5IrD6Gzz'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
  .get('/api/external-engine', (c) => { throw new Error('Not implemented') })
  .post('/api/external-engine', sValidator('json', ExternalEngineRegistrationSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/external-engine/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/external-engine/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', ExternalEngineRegistrationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/external-engine/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/external-engine/:id/analyse',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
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
    sValidator(
      'json',
      z.object({
        providerSecret: z.string().meta({ examples: ['Dee3uwieZei9ahpaici9bee2yahsai0K'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/external-engine/work/:id',
    sValidator('param', z.object({ id: z.string().meta({ examples: ['aingoohiJee2sius'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/token',
    sValidator(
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
  .delete('/api/token', (c) => { throw new Error('Not implemented') })
  .post('/api/token/test', (c) => { throw new Error('Not implemented') })
