import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        ids: v.string(),
        withSignal: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        withGameIds: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        withGameMetas: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/player', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/player/top/:nb/:perfType',
    sValidator(
      'param',
      v.object({
        nb: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          v.metadata({ examples: [100] }),
        ),
        perfType: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['bullet'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/:username',
    sValidator('param', v.object({ username: v.string() })),
    sValidator(
      'query',
      v.object({
        trophies: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        profile: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        rank: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        fideId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/:username/rating-history',
    sValidator('param', v.object({ username: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/:username/perf/:perf',
    sValidator('param', v.object({ username: v.string(), perf: PerfTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/:username/activity',
    sValidator('param', v.object({ username: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/puzzle/daily', (c) => { throw new Error('Not implemented') })
  .get('/api/puzzle/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/puzzle/next',
    sValidator(
      'query',
      v.partial(
        v.object({
          angle: v.string(),
          difficulty: v.picklist(['easiest', 'easier', 'normal', 'harder', 'hardest']),
          color: v.picklist(['white', 'black']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/puzzle/batch/:angle',
    sValidator('param', v.object({ angle: v.pipe(v.string(), v.metadata({ examples: ['mix'] })) })),
    sValidator(
      'query',
      v.object({
        difficulty: v.optional(v.picklist(['easiest', 'easier', 'normal', 'harder', 'hardest'])),
        nb: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50),
            ),
            '15',
          ),
          v.metadata({ examples: [10], default: 15 }),
        ),
        color: v.optional(v.picklist(['white', 'black'])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/puzzle/batch/:angle',
    sValidator('param', v.object({ angle: v.pipe(v.string(), v.metadata({ examples: ['mix'] })) })),
    sValidator(
      'query',
      v.object({
        nb: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 50 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(50),
            ),
            '0',
          ),
          v.metadata({ examples: [1], default: 0 }),
        ),
      }),
    ),
    sValidator('json', PuzzleBatchSolveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/puzzle/activity',
    sValidator(
      'query',
      v.partial(
        v.object({
          max: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          before: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1356998400070 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1356998400070),
          ),
          since: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1356998400070 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1356998400070),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/puzzle/replay/:days/:theme',
    sValidator(
      'param',
      v.object({
        days: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        theme: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/puzzle/dashboard/:days',
    sValidator(
      'param',
      v.object({
        days: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storm/dashboard/:username',
    sValidator('param', v.object({ username: v.string() })),
    sValidator(
      'query',
      v.object({
        days: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 365 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(365),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/racer', (c) => { throw new Error('Not implemented') })
  .get('/api/racer/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/users',
    sValidator(
      'query',
      v.object({
        profile: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        rank: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/account', (c) => { throw new Error('Not implemented') })
  .get('/api/account/email', (c) => { throw new Error('Not implemented') })
  .get('/api/account/preferences', (c) => { throw new Error('Not implemented') })
  .get('/api/account/kid', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/account/kid',
    sValidator(
      'query',
      v.object({
        v: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/game/:gameId/chat',
    sValidator(
      'param',
      v.object({ gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/:username/current-game',
    sValidator('param', v.object({ username: v.string() })),
    sValidator(
      'query',
      v.object({
        moves: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        pgnInJson: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        tags: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        clocks: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        evals: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        accuracy: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        opening: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        division: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        literate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(
          v.picklist(['application/x-chess-pgn', 'application/json']),
          'application/x-chess-pgn',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/games/user/:username',
    sValidator('param', v.object({ username: v.string() })),
    sValidator(
      'query',
      v.object({
        since: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1356998400070 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1356998400070),
          ),
        ),
        until: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1356998400070 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1356998400070),
          ),
        ),
        max: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
        vs: v.optional(v.string()),
        rated: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        perfType: v.optional(PerfTypeSchema),
        color: v.optional(v.picklist(['white', 'black'])),
        analysed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        moves: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        pgnInJson: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        tags: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        clocks: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        evals: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        accuracy: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        opening: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        division: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        ongoing: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        finished: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        literate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        lastFen: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        withBookmarked: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        sort: v.optional(v.picklist(['dateAsc', 'dateDesc']), 'dateDesc'),
      }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(
          v.picklist(['application/x-chess-pgn', 'application/x-ndjson']),
          'application/x-chess-pgn',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/games/export/_ids',
    sValidator(
      'query',
      v.object({
        moves: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        pgnInJson: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        tags: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        clocks: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        evals: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        accuracy: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        opening: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        division: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        literate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(
          v.picklist(['application/x-chess-pgn', 'application/x-ndjson']),
          'application/x-chess-pgn',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/stream/games-by-users',
    sValidator(
      'query',
      v.object({
        withCurrentGames: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/stream/games/:streamId',
    sValidator(
      'param',
      v.object({
        streamId: v.pipe(
          v.string(),
          v.description(
            'Arbitrary stream ID that you can later use to add game IDs to the stream.',
          ),
          v.metadata({ examples: ['myAppName-someRandomId'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/stream/games/:streamId/add',
    sValidator(
      'param',
      v.object({
        streamId: v.pipe(
          v.string(),
          v.description(
            'The stream ID you used to [create the stream](#tag/games/POST/api/stream/games/{streamId}).',
          ),
          v.metadata({ examples: ['myAppName-someRandomId'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/account/playing',
    sValidator(
      'query',
      v.object({
        nb: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50),
            ),
            '9',
          ),
          v.metadata({ default: 9 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/stream/game/:id',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['LuGQwhBb'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/import',
    sValidator(
      'form',
      v.partial(
        v.object({
          pgn: v.pipe(
            v.string(),
            v.description(
              'The PGN. It can contain only one game. Most standard tags are supported.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/games/export/imports', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/games/export/bookmarks',
    sValidator(
      'query',
      v.object({
        since: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1356998400070 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1356998400070),
          ),
        ),
        until: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1356998400070 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1356998400070),
          ),
        ),
        max: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
        moves: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        pgnInJson: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        tags: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        clocks: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        evals: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        accuracy: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        opening: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        division: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        literate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        lastFen: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        sort: v.optional(v.picklist(['dateAsc', 'dateDesc']), 'dateDesc'),
      }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(
          v.picklist(['application/x-chess-pgn', 'application/x-ndjson']),
          'application/x-chess-pgn',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/version', (c) => { throw new Error('Not implemented') })
  .get('/api/tv/channels', (c) => { throw new Error('Not implemented') })
  .get('/api/tv/feed', (c) => { throw new Error('Not implemented') })
  .get('/api/tv/:channel/feed', sValidator('param', v.object({ channel: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/tv/:channel',
    sValidator('param', v.object({ channel: v.string() })),
    sValidator(
      'query',
      v.object({
        nb: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 30 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(30),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        moves: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        pgnInJson: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        tags: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        clocks: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        opening: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(
          v.picklist(['application/x-chess-pgn', 'application/x-ndjson']),
          'application/x-chess-pgn',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/tournament', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/tournament',
    sValidator(
      'form',
      v.object({
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(30)),
            v.description('The tournament name. Leave empty to get a random Grandmaster name'),
          ),
        ),
        clockTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              enum: [
                0, 0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 5, 6, 7, 8, 10, 15, 20, 25, 30, 40, 50, 60,
              ],
            }),
            v.transform((input) => Number(input)),
            v.union([
              v.literal(0),
              v.literal(0.25),
              v.literal(0.5),
              v.literal(0.75),
              v.literal(1),
              v.literal(1.5),
              v.literal(2),
              v.literal(3),
              v.literal(4),
              v.literal(5),
              v.literal(6),
              v.literal(7),
              v.literal(8),
              v.literal(10),
              v.literal(15),
              v.literal(20),
              v.literal(25),
              v.literal(30),
              v.literal(40),
              v.literal(50),
              v.literal(60),
            ]),
          ),
          v.description('Clock initial time in minutes'),
          v.metadata({ examples: [2] }),
        ),
        clockIncrement: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              enum: [0, 1, 2, 3, 4, 5, 6, 7, 10, 15, 20, 25, 30, 40, 50, 60],
            }),
            v.transform((input) => Number(input)),
            v.union([
              v.literal(0),
              v.literal(1),
              v.literal(2),
              v.literal(3),
              v.literal(4),
              v.literal(5),
              v.literal(6),
              v.literal(7),
              v.literal(10),
              v.literal(15),
              v.literal(20),
              v.literal(25),
              v.literal(30),
              v.literal(40),
              v.literal(50),
              v.literal(60),
            ]),
          ),
          v.description('Clock increment in seconds'),
          v.metadata({ examples: [1] }),
        ),
        minutes: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              enum: [
                20, 25, 30, 35, 40, 45, 50, 55, 60, 70, 80, 90, 100, 110, 120, 150, 180, 210, 240,
                270, 300, 330, 360, 420, 480, 540, 600, 720,
              ],
            }),
            v.transform((input) => Number(input)),
            v.union([
              v.literal(20),
              v.literal(25),
              v.literal(30),
              v.literal(35),
              v.literal(40),
              v.literal(45),
              v.literal(50),
              v.literal(55),
              v.literal(60),
              v.literal(70),
              v.literal(80),
              v.literal(90),
              v.literal(100),
              v.literal(110),
              v.literal(120),
              v.literal(150),
              v.literal(180),
              v.literal(210),
              v.literal(240),
              v.literal(270),
              v.literal(300),
              v.literal(330),
              v.literal(360),
              v.literal(420),
              v.literal(480),
              v.literal(540),
              v.literal(600),
              v.literal(720),
            ]),
          ),
          v.description('How long the tournament lasts, in minutes'),
          v.metadata({ examples: [60] }),
        ),
        waitMinutes: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [1, 2, 3, 5, 10, 15, 20, 30, 45, 60] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(1),
                v.literal(2),
                v.literal(3),
                v.literal(5),
                v.literal(10),
                v.literal(15),
                v.literal(20),
                v.literal(30),
                v.literal(45),
                v.literal(60),
              ]),
            ),
            '5',
          ),
          v.description('How long to wait before starting the tournament, from now, in minutes'),
          v.metadata({ default: 5 }),
        ),
        startDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Timestamp (in milliseconds) to start the tournament at a given date and time. Overrides the `waitMinutes` setting',
            ),
          ),
        ),
        variant: v.optional(VariantKeySchema),
        rated: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description('Games are rated and impact players ratings'),
        ),
        position: v.optional(FromPositionFENSchema),
        berserkable: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description(
            'Whether the players can use berserk. Only allowed if clockIncrement <= clockTime * 2',
          ),
        ),
        streakable: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description('After 2 wins, consecutive wins grant 4 points instead of 2.'),
        ),
        hasChat: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description('Whether the players can discuss in a chat'),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Anything you want to tell players about the tournament'),
          ),
        ),
        password: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Make the tournament private, and restrict access with a password.\nYou can also [generate user-specific entry codes](https://github.com/lichess-org/api-demo/tree/master/example/tournament-entry-code)\nbased on this password.\n',
            ),
          ),
        ),
        teamBattleByTeam: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Set the ID of a team you lead to create a team battle.\nThe other teams can be added using the [team battle edit endpoint](#tag/arena-tournaments/POST/api/tournament/team-battle/{id}).\n',
            ),
          ),
        ),
        'conditions.teamMember.teamId': v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Restrict entry to members of a team.\nThe teamId is the last part of a team URL, e.g. `https://lichess.org/team/coders` has teamId = `coders`.\nLeave empty to let everyone join the tournament.\nDo not use this to create team battles, use `teamBattleByTeam` instead.\n',
            ),
          ),
        ),
        'conditions.minRating.rating': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                enum: [
                  1000, 1100, 1200, 1300, 1400, 1500, 1600, 1700, 1800, 1900, 2000, 2100, 2200,
                  2300, 2400, 2500, 2600,
                ],
              }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(1000),
                v.literal(1100),
                v.literal(1200),
                v.literal(1300),
                v.literal(1400),
                v.literal(1500),
                v.literal(1600),
                v.literal(1700),
                v.literal(1800),
                v.literal(1900),
                v.literal(2000),
                v.literal(2100),
                v.literal(2200),
                v.literal(2300),
                v.literal(2400),
                v.literal(2500),
                v.literal(2600),
              ]),
            ),
            v.description(
              'Minimum rating to join. Leave empty to let everyone join the tournament.',
            ),
          ),
        ),
        'conditions.maxRating.rating': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                enum: [
                  2200, 2100, 2000, 1900, 1800, 1700, 1600, 1500, 1400, 1300, 1200, 1100, 1000, 900,
                  800,
                ],
              }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(2200),
                v.literal(2100),
                v.literal(2000),
                v.literal(1900),
                v.literal(1800),
                v.literal(1700),
                v.literal(1600),
                v.literal(1500),
                v.literal(1400),
                v.literal(1300),
                v.literal(1200),
                v.literal(1100),
                v.literal(1000),
                v.literal(900),
                v.literal(800),
              ]),
            ),
            v.description(
              'Maximum rating to join. Based on best rating reached in the last 7 days. Leave empty to let everyone join the tournament.',
            ),
          ),
        ),
        'conditions.nbRatedGame.nb': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                enum: [0, 5, 10, 15, 20, 30, 40, 50, 75, 100, 150, 200],
              }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(0),
                v.literal(5),
                v.literal(10),
                v.literal(15),
                v.literal(20),
                v.literal(30),
                v.literal(40),
                v.literal(50),
                v.literal(75),
                v.literal(100),
                v.literal(150),
                v.literal(200),
              ]),
            ),
            v.description('Minimum number of rated games required to join.'),
          ),
        ),
        'conditions.allowList': v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Predefined list of usernames that are allowed to join, separated by commas.\nIf this list is non-empty, then usernames absent from this list will be forbidden to join.\nAdding `%titled` to the list additionally allows any titled player to join.\nExample: `thibault,german11,%titled`\n',
            ),
          ),
        ),
        'conditions.bots': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('Whether bots are allowed to join the tournament.'),
        ),
        'conditions.accountAge': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [1, 3, 7, 14, 30, 60, 90, 180, 365, 730, 1095] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(1),
                v.literal(3),
                v.literal(7),
                v.literal(14),
                v.literal(30),
                v.literal(60),
                v.literal(90),
                v.literal(180),
                v.literal(365),
                v.literal(730),
                v.literal(1095),
              ]),
            ),
            v.description('Minium account age in days required to join.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tournament/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '1',
          ),
          v.metadata({ examples: [1], default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tournament/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'form',
      v.object({
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(30)),
            v.description('The tournament name. Leave empty to get a random Grandmaster name'),
          ),
        ),
        clockTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              enum: [
                0, 0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 5, 6, 7, 8, 10, 15, 20, 25, 30, 40, 50, 60,
              ],
            }),
            v.transform((input) => Number(input)),
            v.union([
              v.literal(0),
              v.literal(0.25),
              v.literal(0.5),
              v.literal(0.75),
              v.literal(1),
              v.literal(1.5),
              v.literal(2),
              v.literal(3),
              v.literal(4),
              v.literal(5),
              v.literal(6),
              v.literal(7),
              v.literal(8),
              v.literal(10),
              v.literal(15),
              v.literal(20),
              v.literal(25),
              v.literal(30),
              v.literal(40),
              v.literal(50),
              v.literal(60),
            ]),
          ),
          v.description('Clock initial time in minutes'),
          v.metadata({ examples: [2] }),
        ),
        clockIncrement: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              enum: [0, 1, 2, 3, 4, 5, 6, 7, 10, 15, 20, 25, 30, 40, 50, 60],
            }),
            v.transform((input) => Number(input)),
            v.union([
              v.literal(0),
              v.literal(1),
              v.literal(2),
              v.literal(3),
              v.literal(4),
              v.literal(5),
              v.literal(6),
              v.literal(7),
              v.literal(10),
              v.literal(15),
              v.literal(20),
              v.literal(25),
              v.literal(30),
              v.literal(40),
              v.literal(50),
              v.literal(60),
            ]),
          ),
          v.description('Clock increment in seconds'),
          v.metadata({ examples: [1] }),
        ),
        minutes: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              enum: [
                20, 25, 30, 35, 40, 45, 50, 55, 60, 70, 80, 90, 100, 110, 120, 150, 180, 210, 240,
                270, 300, 330, 360, 420, 480, 540, 600, 720,
              ],
            }),
            v.transform((input) => Number(input)),
            v.union([
              v.literal(20),
              v.literal(25),
              v.literal(30),
              v.literal(35),
              v.literal(40),
              v.literal(45),
              v.literal(50),
              v.literal(55),
              v.literal(60),
              v.literal(70),
              v.literal(80),
              v.literal(90),
              v.literal(100),
              v.literal(110),
              v.literal(120),
              v.literal(150),
              v.literal(180),
              v.literal(210),
              v.literal(240),
              v.literal(270),
              v.literal(300),
              v.literal(330),
              v.literal(360),
              v.literal(420),
              v.literal(480),
              v.literal(540),
              v.literal(600),
              v.literal(720),
            ]),
          ),
          v.description('How long the tournament lasts, in minutes'),
          v.metadata({ examples: [60] }),
        ),
        waitMinutes: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [1, 2, 3, 5, 10, 15, 20, 30, 45, 60] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(1),
                v.literal(2),
                v.literal(3),
                v.literal(5),
                v.literal(10),
                v.literal(15),
                v.literal(20),
                v.literal(30),
                v.literal(45),
                v.literal(60),
              ]),
            ),
            '5',
          ),
          v.description('How long to wait before starting the tournament, from now, in minutes'),
          v.metadata({ default: 5 }),
        ),
        startDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Timestamp (in milliseconds) to start the tournament at a given date and time. Overrides the `waitMinutes` setting',
            ),
          ),
        ),
        variant: v.optional(VariantKeySchema),
        rated: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description('Games are rated and impact players ratings'),
        ),
        position: v.optional(FromPositionFENSchema),
        berserkable: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description(
            'Whether the players can use berserk. Only allowed if clockIncrement <= clockTime * 2',
          ),
        ),
        streakable: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description('After 2 wins, consecutive wins grant 4 points instead of 2.'),
        ),
        hasChat: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description('Whether the players can discuss in a chat'),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Anything you want to tell players about the tournament'),
          ),
        ),
        password: v.optional(
          v.pipe(
            v.string(),
            v.description('Make the tournament private, and restrict access with a password'),
          ),
        ),
        'conditions.minRating.rating': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                enum: [
                  1000, 1100, 1200, 1300, 1400, 1500, 1600, 1700, 1800, 1900, 2000, 2100, 2200,
                  2300, 2400, 2500, 2600,
                ],
              }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(1000),
                v.literal(1100),
                v.literal(1200),
                v.literal(1300),
                v.literal(1400),
                v.literal(1500),
                v.literal(1600),
                v.literal(1700),
                v.literal(1800),
                v.literal(1900),
                v.literal(2000),
                v.literal(2100),
                v.literal(2200),
                v.literal(2300),
                v.literal(2400),
                v.literal(2500),
                v.literal(2600),
              ]),
            ),
            v.description(
              'Minimum rating to join. Leave empty to let everyone join the tournament.',
            ),
          ),
        ),
        'conditions.maxRating.rating': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                enum: [
                  2200, 2100, 2000, 1900, 1800, 1700, 1600, 1500, 1400, 1300, 1200, 1100, 1000, 900,
                  800,
                ],
              }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(2200),
                v.literal(2100),
                v.literal(2000),
                v.literal(1900),
                v.literal(1800),
                v.literal(1700),
                v.literal(1600),
                v.literal(1500),
                v.literal(1400),
                v.literal(1300),
                v.literal(1200),
                v.literal(1100),
                v.literal(1000),
                v.literal(900),
                v.literal(800),
              ]),
            ),
            v.description(
              'Maximum rating to join. Based on best rating reached in the last 7 days. Leave empty to let everyone join the tournament.',
            ),
          ),
        ),
        'conditions.nbRatedGame.nb': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                enum: [0, 5, 10, 15, 20, 30, 40, 50, 75, 100, 150, 200],
              }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(0),
                v.literal(5),
                v.literal(10),
                v.literal(15),
                v.literal(20),
                v.literal(30),
                v.literal(40),
                v.literal(50),
                v.literal(75),
                v.literal(100),
                v.literal(150),
                v.literal(200),
              ]),
            ),
            v.description('Minimum number of rated games required to join.'),
          ),
        ),
        'conditions.allowList': v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Predefined list of usernames that are allowed to join, separated by commas.\nIf this list is non-empty, then usernames absent from this list will be forbidden to join.\nAdding `%titled` to the list additionally allows any titled player to join.\nExample: `thibault,german11,%titled`\n',
            ),
          ),
        ),
        'conditions.bots': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('Whether bots are allowed to join the tournament.'),
        ),
        'conditions.accountAge': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [1, 3, 7, 14, 30, 60, 90, 180, 365, 730, 1095] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(1),
                v.literal(3),
                v.literal(7),
                v.literal(14),
                v.literal(30),
                v.literal(60),
                v.literal(90),
                v.literal(180),
                v.literal(365),
                v.literal(730),
                v.literal(1095),
              ]),
            ),
            v.description('Minium account age in days required to join.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tournament/:id/join',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['hL7vMrFQ'] })) }),
    ),
    sValidator(
      'form',
      v.object({
        password: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The tournament password, if one is required.\nCan also be a [user-specific entry code](https://github.com/lichess-org/api-demo/tree/master/example/tournament-entry-code)\ngenerated and shared by the organizer.\n',
            ),
          ),
        ),
        team: v.optional(
          v.pipe(
            v.string(),
            v.description('The team to join the tournament with, for team battle tournaments'),
          ),
        ),
        pairMeAsap: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            'If the tournament is started, attempt to pair the user,\neven if they are not connected to the tournament page.\nThis expires after one minute, to avoid pairing a user who is long gone.\nYou may call "join" again to extend the waiting.\n',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tournament/:id/withdraw',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['hL7vMrFQ'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tournament/:id/terminate',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['hL7vMrFQ'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tournament/team-battle/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.codePoints(8)) })),
    sValidator(
      'form',
      v.object({
        teams: v.pipe(
          v.string(),
          v.description(
            'All team IDs of the team battle, separated by commas.\nMake sure to always send the full list.\nTeams that are not in the list will be removed from the team battle.\nExample: `coders,zhigalko_sergei-fan-club,hhSwTKZv`\n',
          ),
        ),
        nbLeaders: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('Number team leaders per team.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tournament/:id/games',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        player: v.optional(v.string()),
        moves: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        pgnInJson: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        tags: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        clocks: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        evals: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        accuracy: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        opening: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        division: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(
          v.picklist(['application/x-chess-pgn', 'application/x-ndjson']),
          'application/x-chess-pgn',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tournament/:id/results',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        nb: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
        sheet: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/tournament/:id/teams', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/user/:username/tournament/created',
    sValidator('param', v.object({ username: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          nb: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          status: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [10, 20, 30] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(10), v.literal(20), v.literal(30)]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/:username/tournament/played',
    sValidator('param', v.object({ username: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          nb: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          performance: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/swiss/new/:teamId',
    sValidator('param', v.object({ teamId: v.string() })),
    sValidator(
      'form',
      v.object({
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(30)),
            v.description('The tournament name. Leave empty to get a random Grandmaster name'),
          ),
        ),
        'clock.limit': v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              enum: [
                0, 15, 30, 45, 60, 90, 120, 180, 240, 300, 360, 420, 480, 600, 900, 1200, 1500,
                1800, 2400, 3000, 3600, 4200, 4800, 5400, 6000, 6600, 7200, 7800, 8400, 9000, 9600,
                10200, 10800,
              ],
            }),
            v.transform((input) => Number(input)),
            v.union([
              v.literal(0),
              v.literal(15),
              v.literal(30),
              v.literal(45),
              v.literal(60),
              v.literal(90),
              v.literal(120),
              v.literal(180),
              v.literal(240),
              v.literal(300),
              v.literal(360),
              v.literal(420),
              v.literal(480),
              v.literal(600),
              v.literal(900),
              v.literal(1200),
              v.literal(1500),
              v.literal(1800),
              v.literal(2400),
              v.literal(3000),
              v.literal(3600),
              v.literal(4200),
              v.literal(4800),
              v.literal(5400),
              v.literal(6000),
              v.literal(6600),
              v.literal(7200),
              v.literal(7800),
              v.literal(8400),
              v.literal(9000),
              v.literal(9600),
              v.literal(10200),
              v.literal(10800),
            ]),
          ),
          v.description('Clock initial time in seconds'),
          v.metadata({ examples: [300] }),
        ),
        'clock.increment': v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 120 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(120),
          ),
          v.description('Clock increment in seconds'),
          v.metadata({ examples: [1] }),
        ),
        nbRounds: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 3, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(3),
            v.maxValue(100),
          ),
          v.description('Maximum number of rounds to play'),
        ),
        startsAt: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Timestamp in milliseconds to start the tournament at a given date and time. By default, it starts 10 minutes after creation.',
            ),
          ),
        ),
        roundInterval: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                enum: [
                  -1, 5, 10, 20, 30, 45, 60, 120, 180, 300, 600, 900, 1200, 1800, 2700, 3600, 86400,
                  172800, 604800, 99999999,
                ],
              }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(-1),
                v.literal(5),
                v.literal(10),
                v.literal(20),
                v.literal(30),
                v.literal(45),
                v.literal(60),
                v.literal(120),
                v.literal(180),
                v.literal(300),
                v.literal(600),
                v.literal(900),
                v.literal(1200),
                v.literal(1800),
                v.literal(2700),
                v.literal(3600),
                v.literal(86400),
                v.literal(172800),
                v.literal(604800),
                v.literal(99999999),
              ]),
            ),
            v.description(
              'How long to wait between each round, in seconds.\nSet to 99999999 to manually schedule each round from the tournament UI.\nIf empty or -1, a sensible value is picked automatically.\n',
            ),
          ),
        ),
        variant: v.optional(VariantKeySchema),
        position: v.optional(SwissFromPositionFENSchema),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Anything you want to tell players about the tournament'),
          ),
        ),
        rated: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description('Games are rated and impact players ratings'),
        ),
        password: v.optional(
          v.pipe(
            v.string(),
            v.description('Make the tournament private and restrict access with a password.'),
          ),
        ),
        forbiddenPairings: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Usernames of players that must not play together.\nTwo usernames per line, separated by a space.\n',
            ),
          ),
        ),
        manualPairings: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Manual pairings for the next round.\nTwo usernames per line, separated by a space. Example:\n```\nPlayerA PlayerB\nPlayerC PlayerD\n```\nTo give a bye (1 point) to a player instead of a pairing, add a line like so:\n```\nPlayerE 1\n```\nMissing players will be considered absent and get zero points.\n',
            ),
          ),
        ),
        chatFor: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [0, 10, 20, 30] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(0), v.literal(10), v.literal(20), v.literal(30)]),
            ),
            '20',
          ),
          v.description(
            'Who can read and write in the chat.\n- 0  = No-one\n- 10 = Only team leaders\n- 20 = Only team members\n- 30 = All Lichess players\n',
          ),
          v.metadata({ default: 20 }),
        ),
        'conditions.minRating.rating': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                enum: [
                  1000, 1100, 1200, 1300, 1400, 1500, 1600, 1700, 1800, 1900, 2000, 2100, 2200,
                  2300, 2400, 2500, 2600,
                ],
              }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(1000),
                v.literal(1100),
                v.literal(1200),
                v.literal(1300),
                v.literal(1400),
                v.literal(1500),
                v.literal(1600),
                v.literal(1700),
                v.literal(1800),
                v.literal(1900),
                v.literal(2000),
                v.literal(2100),
                v.literal(2200),
                v.literal(2300),
                v.literal(2400),
                v.literal(2500),
                v.literal(2600),
              ]),
            ),
            v.description(
              'Minimum rating to join. Leave empty to let everyone join the tournament.',
            ),
          ),
        ),
        'conditions.maxRating.rating': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                enum: [
                  2200, 2100, 2000, 1900, 1800, 1700, 1600, 1500, 1400, 1300, 1200, 1100, 1000, 900,
                  800,
                ],
              }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(2200),
                v.literal(2100),
                v.literal(2000),
                v.literal(1900),
                v.literal(1800),
                v.literal(1700),
                v.literal(1600),
                v.literal(1500),
                v.literal(1400),
                v.literal(1300),
                v.literal(1200),
                v.literal(1100),
                v.literal(1000),
                v.literal(900),
                v.literal(800),
              ]),
            ),
            v.description(
              'Maximum rating to join. Based on best rating reached in the last 7 days. Leave empty to let everyone join the tournament.',
            ),
          ),
        ),
        'conditions.nbRatedGame.nb': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(200),
            ),
            v.description('Minimum number of rated games required to join.'),
          ),
        ),
        'conditions.playYourGames': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            "Only let players join if they have played their last swiss game.\nIf they failed to show up in a recent swiss event, they won't be able to enter yours.\nThis results in a better swiss experience for the players who actually show up.\n",
          ),
        ),
        'conditions.allowList': v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Predefined list of usernames that are allowed to join, separated by commas.\nIf this list is non-empty, then usernames absent from this list will be forbidden to join.\nAdding `%titled` to the list additionally allows any titled player to join.\nExample: `thibault,german11,%titled`\n',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/swiss/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/swiss/:id/edit',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['hL7vMrFQ'] })) }),
    ),
    sValidator(
      'form',
      v.object({
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(30)),
            v.description('The tournament name. Leave empty to get a random Grandmaster name'),
          ),
        ),
        'clock.limit': v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              enum: [
                0, 15, 30, 45, 60, 90, 120, 180, 240, 300, 360, 420, 480, 600, 900, 1200, 1500,
                1800, 2400, 3000, 3600, 4200, 4800, 5400, 6000, 6600, 7200, 7800, 8400, 9000, 9600,
                10200, 10800,
              ],
            }),
            v.transform((input) => Number(input)),
            v.union([
              v.literal(0),
              v.literal(15),
              v.literal(30),
              v.literal(45),
              v.literal(60),
              v.literal(90),
              v.literal(120),
              v.literal(180),
              v.literal(240),
              v.literal(300),
              v.literal(360),
              v.literal(420),
              v.literal(480),
              v.literal(600),
              v.literal(900),
              v.literal(1200),
              v.literal(1500),
              v.literal(1800),
              v.literal(2400),
              v.literal(3000),
              v.literal(3600),
              v.literal(4200),
              v.literal(4800),
              v.literal(5400),
              v.literal(6000),
              v.literal(6600),
              v.literal(7200),
              v.literal(7800),
              v.literal(8400),
              v.literal(9000),
              v.literal(9600),
              v.literal(10200),
              v.literal(10800),
            ]),
          ),
          v.description('Clock initial time in seconds'),
          v.metadata({ examples: [300] }),
        ),
        'clock.increment': v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 120 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(120),
          ),
          v.description('Clock increment in seconds'),
          v.metadata({ examples: [1] }),
        ),
        nbRounds: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 3, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(3),
            v.maxValue(100),
          ),
          v.description('Maximum number of rounds to play'),
        ),
        startsAt: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Timestamp in milliseconds to start the tournament at a given date and time. By default, it starts 10 minutes after creation.',
            ),
          ),
        ),
        roundInterval: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                enum: [
                  -1, 5, 10, 20, 30, 45, 60, 120, 180, 300, 600, 900, 1200, 1800, 2700, 3600, 86400,
                  172800, 604800, 99999999,
                ],
              }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(-1),
                v.literal(5),
                v.literal(10),
                v.literal(20),
                v.literal(30),
                v.literal(45),
                v.literal(60),
                v.literal(120),
                v.literal(180),
                v.literal(300),
                v.literal(600),
                v.literal(900),
                v.literal(1200),
                v.literal(1800),
                v.literal(2700),
                v.literal(3600),
                v.literal(86400),
                v.literal(172800),
                v.literal(604800),
                v.literal(99999999),
              ]),
            ),
            v.description(
              'How long to wait between each round, in seconds.\nSet to 99999999 to manually schedule each round from the tournament UI, or [with the API](#tag/tournaments-swiss/POST/api/swiss/{id}/schedule-next-round).\nIf empty or -1, a sensible value is picked automatically.\n',
            ),
          ),
        ),
        variant: v.optional(VariantKeySchema),
        position: v.optional(SwissFromPositionFENSchema),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Anything you want to tell players about the tournament'),
          ),
        ),
        rated: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description('Games are rated and impact players ratings'),
        ),
        password: v.optional(
          v.pipe(
            v.string(),
            v.description('Make the tournament private and restrict access with a password.'),
          ),
        ),
        forbiddenPairings: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Usernames of players that must not play together.\nTwo usernames per line, separated by a space.\n',
            ),
          ),
        ),
        manualPairings: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Manual pairings for the next round.\nTwo usernames per line, separated by a space.\nPresent players without a valid pairing will be given a bye, which is worth 1 point.\nForfeited players will get 0 points.\n',
            ),
          ),
        ),
        chatFor: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [0, 10, 20, 30] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(0), v.literal(10), v.literal(20), v.literal(30)]),
            ),
            '20',
          ),
          v.description(
            'Who can read and write in the chat.\n- 0  = No-one\n- 10 = Only team leaders\n- 20 = Only team members\n- 30 = All Lichess players\n',
          ),
          v.metadata({ default: 20 }),
        ),
        'conditions.minRating.rating': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                enum: [
                  1000, 1100, 1200, 1300, 1400, 1500, 1600, 1700, 1800, 1900, 2000, 2100, 2200,
                  2300, 2400, 2500, 2600,
                ],
              }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(1000),
                v.literal(1100),
                v.literal(1200),
                v.literal(1300),
                v.literal(1400),
                v.literal(1500),
                v.literal(1600),
                v.literal(1700),
                v.literal(1800),
                v.literal(1900),
                v.literal(2000),
                v.literal(2100),
                v.literal(2200),
                v.literal(2300),
                v.literal(2400),
                v.literal(2500),
                v.literal(2600),
              ]),
            ),
            v.description(
              'Minimum rating to join. Leave empty to let everyone join the tournament.',
            ),
          ),
        ),
        'conditions.maxRating.rating': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                enum: [
                  2200, 2100, 2000, 1900, 1800, 1700, 1600, 1500, 1400, 1300, 1200, 1100, 1000, 900,
                  800,
                ],
              }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(2200),
                v.literal(2100),
                v.literal(2000),
                v.literal(1900),
                v.literal(1800),
                v.literal(1700),
                v.literal(1600),
                v.literal(1500),
                v.literal(1400),
                v.literal(1300),
                v.literal(1200),
                v.literal(1100),
                v.literal(1000),
                v.literal(900),
                v.literal(800),
              ]),
            ),
            v.description(
              'Maximum rating to join. Based on best rating reached in the last 7 days. Leave empty to let everyone join the tournament.',
            ),
          ),
        ),
        'conditions.nbRatedGame.nb': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(200),
            ),
            v.description('Minimum number of rated games required to join.'),
          ),
        ),
        'conditions.playYourGames': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            "Only let players join if they have played their last swiss game.\nIf they failed to show up in a recent swiss event, they won't be able to enter yours.\nThis results in a better swiss experience for the players who actually show up.\n",
          ),
        ),
        'conditions.allowList': v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Predefined list of usernames that are allowed to join, separated by commas.\nIf this list is non-empty, then usernames absent from this list will be forbidden to join.\nAdding `%titled` to the list additionally allows any titled player to join.\nExample: `thibault,german11,%titled`\n',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/swiss/:id/schedule-next-round',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['hL7vMrFQ'] })) }),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          date: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Timestamp in milliseconds to start the next round at a given date and time.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/swiss/:id/join',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['hL7vMrFQ'] })) }),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          password: v.pipe(
            v.string(),
            v.description('The tournament password, if one is required'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/swiss/:id/withdraw',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['hL7vMrFQ'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/swiss/:id/terminate',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['W5FrxusN'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/swiss/:id/games',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        player: v.optional(v.string()),
        moves: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        pgnInJson: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        tags: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        clocks: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        evals: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        accuracy: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        opening: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        division: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(
          v.picklist(['application/x-chess-pgn', 'application/x-ndjson']),
          'application/x-chess-pgn',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/swiss/:id/results',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          nb: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/team/:teamId/swiss',
    sValidator('param', v.object({ teamId: v.string() })),
    sValidator(
      'query',
      v.object({
        max: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        status: v.optional(SwissStatusSchema),
        createdBy: v.optional(v.string()),
        name: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/study/:studyId/:chapterId.pgn',
    sValidator(
      'param',
      v.object({
        studyId: v.pipe(v.string(), v.codePoints(8)),
        chapterId: v.pipe(v.string(), v.codePoints(8)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        clocks: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        comments: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        variations: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        orientation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/study/:studyId.pgn',
    sValidator('param', v.object({ studyId: v.pipe(v.string(), v.codePoints(8)) })),
    sValidator(
      'query',
      v.object({
        clocks: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        comments: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        variations: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        orientation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/api/study/:studyId.pgn',
    sValidator('param', v.object({ studyId: v.pipe(v.string(), v.codePoints(8)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/study',
    sValidator(
      'form',
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(100)),
          v.description('The study name.'),
        ),
        visibility: v.pipe(
          v.optional(v.picklist(['public', 'unlisted', 'private']), 'unlisted'),
          v.description(
            "Who can view the study.\n* `public`: Default. Anyone can view the study, it appears on public listings\n* `unlisted`: Only people with the link can view the study, it doesn't appear on public listings\n* `private`: Only the study members can view the study\n",
          ),
        ),
        flair: v.optional(FlairSchema),
        computer: StudyUserSelectionSchema,
        explorer: StudyUserSelectionSchema,
        cloneable: StudyUserSelectionSchema,
        shareable: StudyUserSelectionSchema,
        chat: StudyUserSelectionSchema,
        sticky: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description('Keep everyone on the same chapter and position.'),
        ),
        description: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('Add pinned study comment right under the board.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/study/:studyId/import-pgn',
    sValidator('param', v.object({ studyId: v.string() })),
    sValidator(
      'form',
      v.object({
        pgn: v.pipe(
          v.string(),
          v.description(
            'PGN to import. Can contain multiple games separated by 2 or more newlines.\n',
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
            v.description(
              'Name of the new chapter.\nIf not specified, or if multiple chapters are created, the names will be inferred from the PGN tags.\n',
            ),
          ),
        ),
        orientation: v.optional(
          v.pipe(
            v.picklist(['white', 'black']),
            v.description(
              'Board orientation.\nIf not specified, the orientation is automatically determined.\n',
            ),
          ),
        ),
        variant: v.optional(VariantKeySchema),
        mode: v.optional(
          v.pipe(
            v.picklist(['practice', 'conceal', 'gamebook']),
            v.description(
              'Analysis mode.\nIf not specified, Normal analysis.\n* practice - Practise with Computer\n* conceal - Hide next moves\n* gamebook - Interactive lesson\n',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/study/:studyId/:chapterId/tags',
    sValidator(
      'param',
      v.object({
        studyId: v.pipe(v.string(), v.codePoints(8)),
        chapterId: v.pipe(v.string(), v.codePoints(8)),
      }),
    ),
    sValidator(
      'form',
      v.object({
        pgn: v.pipe(
          v.string(),
          v.description(
            'PGN text containing the tags. Only the tags are used. Moves are just ignored.\n',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/study/:studyId/:chapterId/moves',
    sValidator(
      'param',
      v.object({
        studyId: v.pipe(v.string(), v.codePoints(8)),
        chapterId: v.pipe(v.string(), v.codePoints(8)),
      }),
    ),
    sValidator(
      'form',
      v.object({
        pgn: v.pipe(
          v.string(),
          v.description(
            "PGN text containing the moves that will replace the chapter's existing moves.\nAny provided tags are ignored.\n",
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/study/by/:username/export.pgn',
    sValidator('param', v.object({ username: v.string() })),
    sValidator(
      'query',
      v.object({
        clocks: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        comments: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        variations: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        orientation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/study/by/:username',
    sValidator('param', v.object({ username: v.string() })),
    sValidator(
      'query',
      v.object({
        topics: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/study/:studyId/:chapterId',
    sValidator(
      'param',
      v.object({
        studyId: v.pipe(v.string(), v.codePoints(8)),
        chapterId: v.pipe(v.string(), v.codePoints(8)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/broadcast',
    sValidator(
      'query',
      v.object({
        nb: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        html: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        live: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/broadcast/top',
    sValidator(
      'query',
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 20 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(20),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        html: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/broadcast/by/:username',
    sValidator('param', v.object({ username: v.string() })),
    sValidator(
      'query',
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ examples: [1], default: 1 }),
        ),
        html: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/broadcast/search',
    sValidator(
      'query',
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 20 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(20),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        q: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/broadcast/:broadcastTournamentId',
    sValidator('param', v.object({ broadcastTournamentId: v.pipe(v.string(), v.codePoints(8)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/broadcast/:broadcastTournamentSlug/:broadcastRoundSlug/:broadcastRoundId',
    sValidator(
      'param',
      v.object({
        broadcastTournamentSlug: v.string(),
        broadcastRoundSlug: v.string(),
        broadcastRoundId: v.pipe(v.string(), v.codePoints(8)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/broadcast/round/:broadcastRoundId/reset',
    sValidator('param', v.object({ broadcastRoundId: v.pipe(v.string(), v.codePoints(8)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/broadcast/round/:broadcastRoundId/push',
    sValidator('param', v.object({ broadcastRoundId: v.pipe(v.string(), v.codePoints(8)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/stream/broadcast/round/:broadcastRoundId.pgn',
    sValidator('param', v.object({ broadcastRoundId: v.pipe(v.string(), v.codePoints(8)) })),
    sValidator(
      'query',
      v.object({
        clocks: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        comments: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/stream/broadcast/tour/:broadcastTourId.pgn',
    sValidator('param', v.object({ broadcastTourId: v.pipe(v.string(), v.codePoints(8)) })),
    sValidator(
      'query',
      v.object({
        clocks: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        comments: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/stream/broadcast/group/:broadcastGroupId.pgn',
    sValidator('param', v.object({ broadcastGroupId: v.pipe(v.string(), v.codePoints(8)) })),
    sValidator(
      'query',
      v.object({
        clocks: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        comments: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/broadcast/round/:broadcastRoundId.pgn',
    sValidator('param', v.object({ broadcastRoundId: v.pipe(v.string(), v.codePoints(8)) })),
    sValidator(
      'query',
      v.object({
        clocks: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        comments: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/broadcast/:broadcastTournamentId.pgn',
    sValidator('param', v.object({ broadcastTournamentId: v.pipe(v.string(), v.codePoints(8)) })),
    sValidator(
      'query',
      v.object({
        clocks: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        comments: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/broadcast/my-rounds',
    sValidator(
      'query',
      v.partial(
        v.object({
          nb: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            v.metadata({ examples: [20] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/fide/player/:playerId',
    sValidator(
      'param',
      v.object({
        playerId: v.pipe(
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
    '/api/fide/player/:playerId/ratings',
    sValidator(
      'param',
      v.object({
        playerId: v.pipe(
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
    '/api/fide/player',
    sValidator(
      'query',
      v.object({ q: v.pipe(v.string(), v.metadata({ examples: ['Erigaisi Arjun'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/simul', (c) => { throw new Error('Not implemented') })
  .get('/api/team/:teamId', sValidator('param', v.object({ teamId: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/team/all',
    sValidator(
      'query',
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ examples: [1], default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/team/of/:username',
    sValidator(
      'param',
      v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['thibault'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/team/search',
    sValidator(
      'query',
      v.object({
        text: v.optional(v.pipe(v.string(), v.metadata({ examples: ['coders'] }))),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ examples: [1], default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/team/:teamId/users',
    sValidator(
      'param',
      v.object({ teamId: v.pipe(v.string(), v.metadata({ examples: ['coders'] })) }),
    ),
    sValidator(
      'query',
      v.object({
        full: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/team/:teamId/arena',
    sValidator('param', v.object({ teamId: v.string() })),
    sValidator(
      'query',
      v.object({
        max: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        status: v.optional(ArenaStatusNameSchema),
        createdBy: v.optional(v.string()),
        name: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/team/:teamId/requests',
    sValidator('param', v.object({ teamId: v.string() })),
    sValidator(
      'query',
      v.object({
        declined: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/team/:teamId/request/:userId/accept',
    sValidator(
      'param',
      v.object({
        teamId: v.pipe(v.string(), v.metadata({ examples: ['coders'] })),
        userId: v.pipe(v.string(), v.metadata({ examples: ['neio'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/team/:teamId/request/:userId/decline',
    sValidator(
      'param',
      v.object({
        teamId: v.pipe(v.string(), v.metadata({ examples: ['coders'] })),
        userId: v.pipe(v.string(), v.metadata({ examples: ['neio'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/team/:teamId/kick/:userId',
    sValidator(
      'param',
      v.object({
        teamId: v.pipe(v.string(), v.metadata({ examples: ['coders'] })),
        userId: v.pipe(v.string(), v.metadata({ examples: ['neio'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/streamer/live', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/crosstable/:user1/:user2',
    sValidator('param', v.object({ user1: v.string(), user2: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          matchup: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/player/autocomplete',
    sValidator(
      'query',
      v.object({
        term: v.pipe(v.string(), v.minCodePoints(4)),
        exists: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        object: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        names: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        friend: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        team: v.optional(v.string()),
        tour: v.optional(v.string()),
        swiss: v.optional(v.string()),
        teacher: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/:username/note',
    sValidator(
      'param',
      v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['thibault'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/:username/note',
    sValidator(
      'param',
      v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['thibault'] })) }),
    ),
    sValidator(
      'form',
      v.object({ text: v.pipe(v.string(), v.description('The contents of the note')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/rel/following', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/rel/follow/:username',
    sValidator(
      'param',
      v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['thibault'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rel/unfollow/:username',
    sValidator(
      'param',
      v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['thibault'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rel/block/:username',
    sValidator(
      'param',
      v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['thibault'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rel/unblock/:username',
    sValidator(
      'param',
      v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['thibault'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/stream/event', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/board/seek',
    sValidator(
      'form',
      v.intersect([
        v.object({
          rated: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Whether the game is rated and impacts players ratings.'),
            v.metadata({ examples: [true] }),
          ),
          variant: v.optional(VariantKeySchema),
          ratingRange: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The rating range of potential opponents. Better left empty.\nExample: 1500-1800\n',
              ),
            ),
          ),
        }),
        v.union([
          v.object({
            time: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', minimum: 0, maximum: 180 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(0),
                v.maxValue(180),
              ),
              v.description('Clock initial time in minutes. Required for real-time seeks.'),
              v.metadata({ examples: [15] }),
            ),
            increment: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 180 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(180),
              ),
              v.description('Clock increment in seconds. Required for real-time seeks.'),
              v.metadata({ examples: [15] }),
            ),
            color: v.optional(
              v.pipe(
                ChallengeColorSchema,
                v.description(
                  'The color to play. Better left empty to automatically get 50% white.',
                ),
              ),
            ),
          }),
          v.object({
            days: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', enum: [1, 2, 3, 5, 7, 10, 14] }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(1),
                  v.literal(2),
                  v.literal(3),
                  v.literal(5),
                  v.literal(7),
                  v.literal(10),
                  v.literal(14),
                ]),
              ),
              v.description('Days per turn. Required for correspondence seeks.'),
            ),
          }),
        ]),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/board/game/stream/:gameId',
    sValidator(
      'param',
      v.object({ gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/board/game/:gameId/move/:move',
    sValidator(
      'param',
      v.object({
        gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })),
        move: v.pipe(v.string(), v.metadata({ examples: ['e2e4'] })),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          offeringDraw: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/board/game/:gameId/chat',
    sValidator(
      'param',
      v.object({ gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/board/game/:gameId/chat',
    sValidator(
      'param',
      v.object({ gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) }),
    ),
    sValidator(
      'form',
      v.object({
        room: v.picklist(['player', 'spectator']),
        text: v.pipe(v.string(), v.metadata({ examples: ['Thank you for the game!'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/board/game/:gameId/abort',
    sValidator(
      'param',
      v.object({ gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/board/game/:gameId/resign',
    sValidator(
      'param',
      v.object({ gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/board/game/:gameId/draw/:accept',
    sValidator(
      'param',
      v.object({
        gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })),
        accept: v.pipe(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.literal('yes'),
          ]),
          v.metadata({ examples: ['yes'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/board/game/:gameId/takeback/:accept',
    sValidator(
      'param',
      v.object({
        gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })),
        accept: v.pipe(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.literal('yes'),
          ]),
          v.metadata({ examples: ['yes'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/board/game/:gameId/claim-victory',
    sValidator(
      'param',
      v.object({ gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/board/game/:gameId/claim-draw',
    sValidator(
      'param',
      v.object({ gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/board/game/:gameId/berserk',
    sValidator(
      'param',
      v.object({ gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/bot/online',
    sValidator(
      'query',
      v.object({
        nb: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 512 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(512),
            ),
            '100',
          ),
          v.metadata({ examples: [20], default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/bot/account/upgrade', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/bot/game/stream/:gameId',
    sValidator(
      'param',
      v.object({ gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/bot/game/:gameId/move/:move',
    sValidator(
      'param',
      v.object({
        gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })),
        move: v.pipe(v.string(), v.metadata({ examples: ['e2e4'] })),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          offeringDraw: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/bot/game/:gameId/chat',
    sValidator(
      'param',
      v.object({ gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/bot/game/:gameId/chat',
    sValidator(
      'param',
      v.object({ gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) }),
    ),
    sValidator(
      'form',
      v.object({
        room: v.picklist(['player', 'spectator']),
        text: v.pipe(v.string(), v.metadata({ examples: ['Thank you for the game!'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/bot/game/:gameId/abort',
    sValidator(
      'param',
      v.object({ gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/bot/game/:gameId/resign',
    sValidator(
      'param',
      v.object({ gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/bot/game/:gameId/draw/:accept',
    sValidator(
      'param',
      v.object({
        gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })),
        accept: v.pipe(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.literal('yes'),
          ]),
          v.metadata({ examples: ['yes'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/bot/game/:gameId/takeback/:accept',
    sValidator(
      'param',
      v.object({
        gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })),
        accept: v.pipe(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.literal('yes'),
          ]),
          v.metadata({ examples: ['yes'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/bot/game/:gameId/claim-victory',
    sValidator(
      'param',
      v.object({ gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/bot/game/:gameId/claim-draw',
    sValidator(
      'param',
      v.object({ gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/challenge', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/challenge/:username',
    sValidator(
      'param',
      v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['LeelaChess'] })) }),
    ),
    sValidator(
      'form',
      v.intersect([
        v.union([
          v.object({
            'clock.limit': v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 10800 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(10800),
              ),
              v.description(
                'Clock initial time in seconds. If empty, a correspondence game is created. Valid values are 0, 15, 30, 45, 60, 90, and any multiple of 60 up to 10800 (3 hours).',
              ),
              v.metadata({ examples: [300] }),
            ),
            'clock.increment': v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 60 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(60),
              ),
              v.description(
                'Clock increment in seconds. If empty, a correspondence game is created.',
              ),
              v.metadata({ examples: [1] }),
            ),
          }),
          v.object({
            days: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', enum: [1, 2, 3, 5, 7, 10, 14] }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(1),
                  v.literal(2),
                  v.literal(3),
                  v.literal(5),
                  v.literal(7),
                  v.literal(10),
                  v.literal(14),
                ]),
              ),
              v.description(
                'Days per move, for correspondence games. Clock settings must be omitted.',
              ),
            ),
          }),
          v.partial(v.object({})),
        ]),
        v.object({
          rated: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Game is rated and impacts players ratings'),
          ),
          color: v.pipe(
            v.optional(ChallengeColorSchema, 'random'),
            v.description('Which color you get to play'),
          ),
          variant: v.optional(VariantKeySchema),
          fen: v.optional(FromPositionFENSchema),
          keepAliveStream: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                'If set, the response is streamed as [ndjson](#description/streaming-with-nd-json).\nThe challenge is kept alive until the connection is closed by the client.\nWhen the challenge is accepted, declined or canceled, a message of the form `{"done":"accepted"}` is sent,\nthen the connection is closed by the server.\nIf not set, the response is not streamed, and the challenge expires after 20s if not accepted.\n',
              ),
            ),
          ),
          rules: v.optional(
            v.pipe(
              v.picklist(['noAbort', 'noRematch', 'noGiveTime', 'noClaimWin', 'noEarlyDraw']),
              v.description(
                'Extra game rules separated by commas.\nExample: `noAbort,noRematch`\n',
              ),
            ),
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/challenge/:challengeId/show',
    sValidator('param', v.object({ challengeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/challenge/:challengeId/accept',
    sValidator(
      'param',
      v.object({ challengeId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) }),
    ),
    sValidator('query', v.partial(v.object({ color: v.picklist(['white', 'black']) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/challenge/:challengeId/decline',
    sValidator(
      'param',
      v.object({ challengeId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) }),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          reason: v.pipe(
            v.picklist([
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
            ]),
            v.description(
              "Reason the challenge was declined. Only the values listed below are accepted; any other value falls back to `generic`. The reason will be translated to the player's language.",
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/challenge/:challengeId/cancel',
    sValidator(
      'param',
      v.object({ challengeId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })) }),
    ),
    sValidator('query', v.partial(v.object({ opponentToken: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/challenge/ai',
    sValidator(
      'form',
      v.object({
        level: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 8 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(8),
          ),
          v.description('AI strength'),
        ),
        'clock.limit': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 10800 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(10800),
            ),
            v.description(
              'Clock initial time in seconds. If empty, a correspondence game is created.',
            ),
            v.metadata({ examples: [300] }),
          ),
        ),
        'clock.increment': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 60 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(60),
            ),
            v.description(
              'Clock increment in seconds. If empty, a correspondence game is created.',
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        days: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [1, 2, 3, 5, 7, 10, 14] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(1),
                v.literal(2),
                v.literal(3),
                v.literal(5),
                v.literal(7),
                v.literal(10),
                v.literal(14),
              ]),
            ),
            v.description(
              'Days per move, for correspondence games. Clock settings must be omitted.',
            ),
          ),
        ),
        color: v.pipe(
          v.optional(ChallengeColorSchema, 'random'),
          v.description('Which color you get to play'),
        ),
        variant: v.optional(VariantKeySchema),
        fen: v.optional(FromPositionFENSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/challenge/open',
    sValidator(
      'form',
      v.object({
        rated: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('Game is rated and impacts players ratings'),
        ),
        'clock.limit': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 10800 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(10800),
            ),
            v.description(
              'Clock initial time in seconds. If empty, a correspondence game is created.',
            ),
            v.metadata({ examples: [300] }),
          ),
        ),
        'clock.increment': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 60 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(60),
            ),
            v.description(
              'Clock increment in seconds. If empty, a correspondence game is created.',
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        days: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [1, 2, 3, 5, 7, 10, 14] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(1),
                v.literal(2),
                v.literal(3),
                v.literal(5),
                v.literal(7),
                v.literal(10),
                v.literal(14),
              ]),
            ),
            v.description('Days per turn. For correspondence challenges.'),
          ),
        ),
        variant: v.optional(VariantKeySchema),
        fen: v.optional(FromPositionFENSchema),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional name for the challenge, that players will see on the challenge page.',
            ),
          ),
        ),
        rules: v.optional(
          v.pipe(
            v.picklist(['noRematch', 'noGiveTime', 'noClaimWin', 'noEarlyDraw', 'noAbort']),
            v.description(
              'Extra game rules separated by commas.\nExample: `noRematch,noGiveTime`\nThe `noAbort` rule is available for Lichess admins only\n',
            ),
          ),
        ),
        users: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional pair of usernames, separated by a comma.\nIf set, only these users will be allowed to join the game.\nThe first username gets the white pieces.\nExample: `Username1,Username2`\n',
            ),
          ),
        ),
        expiresAt: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              "Timestamp in milliseconds to expire the challenge. Defaults to 24h after creation. Can't be more than 2 weeks after creation.",
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/challenge/:gameId/start-clocks',
    sValidator('param', v.object({ gameId: v.pipe(v.string(), v.description('ID of the game')) })),
    sValidator('query', v.object({ token1: v.string(), token2: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/bulk-pairing', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/bulk-pairing',
    sValidator(
      'form',
      v.object({
        players: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OAuth tokens of all the players to pair, with the syntax `tokenOfWhitePlayerInGame1:tokenOfBlackPlayerInGame1,tokenOfWhitePlayerInGame2:tokenOfBlackPlayerInGame2,...`.\nThe 2 tokens of the players of a game are separated with `:`. The first token gets the white pieces. Games are separated with `,`.\nUp to 1000 tokens can be sent, for a max of 500 games.\nEach token must be included at most once.\nExample: `token1:token2,token3:token4,token5:token6`\n',
            ),
          ),
        ),
        'clock.limit': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 10800 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(10800),
            ),
            v.description('Clock initial time in seconds. Example: `600`\n'),
          ),
        ),
        'clock.increment': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 60 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(60),
            ),
            v.description('Clock increment in seconds. Example: `2`\n'),
          ),
        ),
        days: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [1, 2, 3, 5, 7, 10, 14] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(1),
                v.literal(2),
                v.literal(3),
                v.literal(5),
                v.literal(7),
                v.literal(10),
                v.literal(14),
              ]),
            ),
            v.description('Days per turn. For correspondence games only.'),
          ),
        ),
        pairAt: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Date at which the games will be created as a Unix timestamp in milliseconds.\nUp to 7 days in the future.\nOmit, or set to current date and time, to start the games immediately.\nExample: `1612289869919`\n',
            ),
          ),
        ),
        startClocksAt: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Date at which the clocks will be automatically started as a Unix timestamp in milliseconds.\nUp to 7 days in the future.\nNote that the clocks can start earlier than specified, if players start making moves in the game.\nIf omitted, the clocks will not start automatically.\nExample: `1612289869919`\n',
            ),
          ),
        ),
        rated: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('Game is rated and impacts players ratings'),
        ),
        variant: v.optional(VariantKeySchema),
        fen: v.optional(FromPositionFENSchema),
        message: v.pipe(
          v.optional(v.string(), 'Your game with {opponent} is ready: {game}.'),
          v.description(
            'Message that will be sent to each player, when the game is created.  It is sent from your user account.\n`{opponent}` and `{game}` are placeholders that will be replaced with the opponent and the game URLs.\nYou can omit this field to send the default message,\nbut if you set your own message, it must at least contain the `{game}` placeholder.\nYou can also disable messages entirely, by setting the template to `{noMessage}`. You will then need to notify the players yourself about their games.\n',
          ),
        ),
        rules: v.optional(
          v.pipe(
            v.picklist(['noAbort', 'noRematch', 'noGiveTime', 'noClaimWin', 'noEarlyDraw']),
            v.description('Extra game rules separated by commas.\nExample: `noAbort,noRematch`\n'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/bulk-pairing/:id/start-clocks',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The ID of the bulk pairing'),
          v.metadata({ examples: ['5IrD6Gzz'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/bulk-pairing/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The ID of the bulk pairing'),
          v.metadata({ examples: ['5IrD6Gzz'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/bulk-pairing/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The ID of the bulk pairing'),
          v.metadata({ examples: ['5IrD6Gzz'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/bulk-pairing/:id/games',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The ID of the bulk pairing'),
          v.metadata({ examples: ['5IrD6Gzz'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        moves: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        pgnInJson: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        tags: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        clocks: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        evals: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        accuracy: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        opening: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        division: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        literate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(
          v.picklist(['application/x-chess-pgn', 'application/x-ndjson']),
          'application/x-chess-pgn',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/round/:gameId/add-time/:seconds',
    sValidator(
      'param',
      v.object({
        gameId: v.pipe(v.string(), v.description('ID of the game')),
        seconds: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 5, maximum: 60 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(5),
          v.maxValue(60),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/token/admin-challenge',
    sValidator(
      'form',
      v.object({
        users: v.pipe(
          v.string(),
          v.description('Usernames separated with commas'),
          v.metadata({ examples: ['thibault,neio,lizen2,lizen3'] }),
        ),
        description: v.pipe(
          v.string(),
          v.description('User visible description of the token'),
          v.metadata({ examples: ['FIDE tournament XYZ'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cloud-eval',
    sValidator(
      'query',
      v.object({
        fen: v.string(),
        multiPv: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        variant: v.optional(VariantKeySchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/external-engine', (c) => { throw new Error('Not implemented') })
  .post('/api/external-engine', sValidator('json', ExternalEngineRegistrationSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/external-engine/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/external-engine/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', ExternalEngineRegistrationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/external-engine/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/external-engine/:id/analyse',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'json',
      v.object({
        clientSecret: v.pipe(v.string(), v.metadata({ examples: ['ees_mdF2hK0hlKGSPeC6'] })),
        work: ExternalEngineWorkSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/external-engine/work',
    sValidator(
      'json',
      v.object({
        providerSecret: v.pipe(
          v.string(),
          v.metadata({ examples: ['Dee3uwieZei9ahpaici9bee2yahsai0K'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/external-engine/work/:id',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['aingoohiJee2sius'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/token',
    sValidator(
      'form',
      v.partial(
        v.object({
          grant_type: v.pipe(
            v.literal('authorization_code'),
            v.metadata({ examples: ['authorization_code'] }),
          ),
          code: v.pipe(
            v.string(),
            v.description(
              'The authorization code that was sent in the `code` parameter to your `redirect_uri`.',
            ),
            v.metadata({ examples: ['liu_iS1uOZg99Htmo58ex2jKgYziUfzsnAl0'] }),
          ),
          code_verifier: v.pipe(
            v.string(),
            v.description(
              'A `code_challenge` was used to request the authorization code. This must be the `code_verifier` it was derived from.',
            ),
            v.metadata({
              examples: [
                'Ry1rbGdOMTQtUjhOc0lmTnFKak1LTHV0NjlRMll2aXYtTThkQnlJRkRpaGwyQjh0ZDNFdzFPSG9KUlY4M1NrRzJ5ZHhUdjVZR08zLTZOT3dCN2xLfjZOXzU2WHk4SENP',
              ],
            }),
          ),
          redirect_uri: v.pipe(
            v.string(),
            v.description('Must match the `redirect_uri` used to request the authorization code.'),
            v.metadata({ examples: ['http://example.com/'] }),
          ),
          client_id: v.pipe(
            v.string(),
            v.description('Must match the `client_id` used to request the authorization code.'),
            v.metadata({ examples: ['example.com'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/token', (c) => { throw new Error('Not implemented') })
  .post('/api/token/test', (c) => { throw new Error('Not implemented') })
