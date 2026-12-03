import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        ids: 'string',
        'withSignal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'withGameIds?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'withGameMetas?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        nb: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        perfType:
          "'ultraBullet' | 'bullet' | 'blitz' | 'rapid' | 'classical' | 'chess960' | 'crazyhouse' | 'antichess' | 'atomic' | 'horde' | 'kingOfTheHill' | 'racingKings' | 'threeCheck'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/:username',
    sValidator('param', type({ username: 'string' })),
    sValidator(
      'query',
      type({
        'trophies?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'profile?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'rank?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fideId?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/:username/rating-history',
    sValidator('param', type({ username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/:username/perf/:perf',
    sValidator('param', type({ username: 'string', perf: PerfTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/user/:username/activity', sValidator('param', type({ username: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/puzzle/daily', (c) => { throw new Error('Not implemented') })
  .get('/api/puzzle/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/puzzle/next',
    sValidator(
      'query',
      type({
        'angle?': 'string',
        'difficulty?': "'easiest' | 'easier' | 'normal' | 'harder' | 'hardest'",
        'color?': "'white' | 'black'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/puzzle/batch/:angle',
    sValidator('param', type({ angle: 'string' })),
    sValidator(
      'query',
      type({
        'difficulty?': "'easiest' | 'easier' | 'normal' | 'harder' | 'hardest'",
        'nb?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
        'color?': "'white' | 'black'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/puzzle/batch/:angle',
    sValidator('param', type({ angle: 'string' })),
    sValidator(
      'query',
      type({
        'nb?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 50'),
      }),
    ),
    sValidator('json', PuzzleBatchSolveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/puzzle/activity',
    sValidator(
      'query',
      type({
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'before?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1356998400070'),
        'since?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1356998400070'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/puzzle/replay/:days/:theme',
    sValidator(
      'param',
      type({
        days: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        theme: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/puzzle/dashboard/:days',
    sValidator(
      'param',
      type({
        days: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storm/dashboard/:username',
    sValidator('param', type({ username: 'string' })),
    sValidator(
      'query',
      type({
        'days?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 365'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/racer', (c) => { throw new Error('Not implemented') })
  .get('/api/racer/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/users',
    sValidator(
      'query',
      type({
        'profile?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'rank?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        v: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/game/:gameId/chat', sValidator('param', type({ gameId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/user/:username/current-game',
    sValidator('param', type({ username: 'string' })),
    sValidator(
      'query',
      type({
        'moves?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pgnInJson?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'tags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'clocks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'evals?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'accuracy?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opening?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'division?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'literate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'accept?': "'application/x-chess-pgn' | 'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/games/user/:username',
    sValidator('param', type({ username: 'string' })),
    sValidator(
      'query',
      type({
        'since?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1356998400070'),
        'until?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1356998400070'),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'vs?': 'string',
        'rated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'perfType?': PerfTypeSchema,
        'color?': "'white' | 'black'",
        'analysed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'moves?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pgnInJson?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'tags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'clocks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'evals?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'accuracy?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opening?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'division?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ongoing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'finished?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'literate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'lastFen?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'withBookmarked?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort?': "'dateAsc' | 'dateDesc'",
      }),
    ),
    sValidator('header', type({ 'accept?': "'application/x-chess-pgn' | 'application/x-ndjson'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/games/export/_ids',
    sValidator(
      'query',
      type({
        'moves?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pgnInJson?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'tags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'clocks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'evals?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'accuracy?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opening?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'division?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'literate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'accept?': "'application/x-chess-pgn' | 'application/x-ndjson'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/stream/games-by-users',
    sValidator(
      'query',
      type({
        'withCurrentGames?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/stream/games/:streamId',
    sValidator(
      'param',
      type({
        streamId: type('string').describe(
          'Arbitrary stream ID that you can later use to add game IDs to the stream.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/stream/games/:streamId/add',
    sValidator(
      'param',
      type({
        streamId: type('string').describe(
          'The stream ID you used to [create the stream](#tag/games/POST/api/stream/games/{streamId}).',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/account/playing',
    sValidator(
      'query',
      type({
        'nb?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/stream/game/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/import',
    sValidator(
      'form',
      type({
        'pgn?': type('string').describe(
          'The PGN. It can contain only one game. Most standard tags are supported.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/games/export/imports', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/games/export/bookmarks',
    sValidator(
      'query',
      type({
        'since?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1356998400070'),
        'until?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1356998400070'),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'moves?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pgnInJson?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'tags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'clocks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'evals?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'accuracy?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opening?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'division?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'literate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'lastFen?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort?': "'dateAsc' | 'dateDesc'",
      }),
    ),
    sValidator('header', type({ 'accept?': "'application/x-chess-pgn' | 'application/x-ndjson'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/version', (c) => { throw new Error('Not implemented') })
  .get('/api/tv/channels', (c) => { throw new Error('Not implemented') })
  .get('/api/tv/feed', (c) => { throw new Error('Not implemented') })
  .get('/api/tv/:channel/feed', sValidator('param', type({ channel: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/tv/:channel',
    sValidator('param', type({ channel: 'string' })),
    sValidator(
      'query',
      type({
        'nb?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 30'),
        'moves?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pgnInJson?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'tags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'clocks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opening?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'accept?': "'application/x-chess-pgn' | 'application/x-ndjson'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/tournament', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/tournament',
    sValidator(
      'form',
      type({
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
          .describe('The tournament name. Leave empty to get a random Grandmaster name'),
        clockTime: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type.enumerated(
              0,
              0.25,
              0.5,
              0.75,
              1,
              1.5,
              2,
              3,
              4,
              5,
              6,
              7,
              8,
              10,
              15,
              20,
              25,
              30,
              40,
              50,
              60,
            ),
          )
          .describe('Clock initial time in minutes'),
        clockIncrement: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .pipe(type.enumerated(0, 1, 2, 3, 4, 5, 6, 7, 10, 15, 20, 25, 30, 40, 50, 60))
          .describe('Clock increment in seconds'),
        minutes: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .pipe(
            type.enumerated(
              20,
              25,
              30,
              35,
              40,
              45,
              50,
              55,
              60,
              70,
              80,
              90,
              100,
              110,
              120,
              150,
              180,
              210,
              240,
              270,
              300,
              330,
              360,
              420,
              480,
              540,
              600,
              720,
            ),
          )
          .describe('How long the tournament lasts, in minutes'),
        'waitMinutes?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3 | 5 | 10 | 15 | 20 | 30 | 45 | 60')
          .describe('How long to wait before starting the tournament, from now, in minutes'),
        'startDate?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Timestamp (in milliseconds) to start the tournament at a given date and time. Overrides the `waitMinutes` setting',
          ),
        'variant?': VariantKeySchema,
        'rated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Games are rated and impact players ratings'),
        'position?': FromPositionFENSchema,
        'berserkable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Whether the players can use berserk. Only allowed if clockIncrement <= clockTime * 2',
          ),
        'streakable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('After 2 wins, consecutive wins grant 4 points instead of 2.'),
        'hasChat?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether the players can discuss in a chat'),
        'description?': type('string').describe(
          'Anything you want to tell players about the tournament',
        ),
        'password?': type('string').describe(
          'Make the tournament private, and restrict access with a password.\nYou can also [generate user-specific entry codes](https://github.com/lichess-org/api-demo/tree/master/example/tournament-entry-code)\nbased on this password.\n',
        ),
        'teamBattleByTeam?': type('string').describe(
          'Set the ID of a team you lead to create a team battle.\nThe other teams can be added using the [team battle edit endpoint](#tag/arena-tournaments/POST/api/tournament/team-battle/{id}).\n',
        ),
        'conditions.teamMember.teamId?': type('string').describe(
          'Restrict entry to members of a team.\nThe teamId is the last part of a team URL, e.g. `https://lichess.org/team/coders` has teamId = `coders`.\nLeave empty to let everyone join the tournament.\nDo not use this to create team battles, use `teamBattleByTeam` instead.\n',
        ),
        'conditions.minRating.rating?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .pipe(
            type.enumerated(
              1000,
              1100,
              1200,
              1300,
              1400,
              1500,
              1600,
              1700,
              1800,
              1900,
              2000,
              2100,
              2200,
              2300,
              2400,
              2500,
              2600,
            ),
          )
          .describe('Minimum rating to join. Leave empty to let everyone join the tournament.'),
        'conditions.maxRating.rating?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .pipe(
            type.enumerated(
              2200,
              2100,
              2000,
              1900,
              1800,
              1700,
              1600,
              1500,
              1400,
              1300,
              1200,
              1100,
              1000,
              900,
              800,
            ),
          )
          .describe(
            'Maximum rating to join. Based on best rating reached in the last 7 days. Leave empty to let everyone join the tournament.',
          ),
        'conditions.nbRatedGame.nb?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 5 | 10 | 15 | 20 | 30 | 40 | 50 | 75 | 100 | 150 | 200')
          .describe('Minimum number of rated games required to join.'),
        'conditions.allowList?': type('string').describe(
          'Predefined list of usernames that are allowed to join, separated by commas.\nIf this list is non-empty, then usernames absent from this list will be forbidden to join.\nAdding `%titled` to the list additionally allows any titled player to join.\nExample: `thibault,german11,%titled`\n',
        ),
        'conditions.bots?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether bots are allowed to join the tournament.'),
        'conditions.accountAge?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 3 | 7 | 14 | 30 | 60 | 90 | 180 | 365 | 730 | 1095')
          .describe('Minium account age in days required to join.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tournament/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tournament/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'form',
      type({
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
          .describe('The tournament name. Leave empty to get a random Grandmaster name'),
        clockTime: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type.enumerated(
              0,
              0.25,
              0.5,
              0.75,
              1,
              1.5,
              2,
              3,
              4,
              5,
              6,
              7,
              8,
              10,
              15,
              20,
              25,
              30,
              40,
              50,
              60,
            ),
          )
          .describe('Clock initial time in minutes'),
        clockIncrement: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .pipe(type.enumerated(0, 1, 2, 3, 4, 5, 6, 7, 10, 15, 20, 25, 30, 40, 50, 60))
          .describe('Clock increment in seconds'),
        minutes: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .pipe(
            type.enumerated(
              20,
              25,
              30,
              35,
              40,
              45,
              50,
              55,
              60,
              70,
              80,
              90,
              100,
              110,
              120,
              150,
              180,
              210,
              240,
              270,
              300,
              330,
              360,
              420,
              480,
              540,
              600,
              720,
            ),
          )
          .describe('How long the tournament lasts, in minutes'),
        'waitMinutes?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3 | 5 | 10 | 15 | 20 | 30 | 45 | 60')
          .describe('How long to wait before starting the tournament, from now, in minutes'),
        'startDate?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Timestamp (in milliseconds) to start the tournament at a given date and time. Overrides the `waitMinutes` setting',
          ),
        'variant?': VariantKeySchema,
        'rated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Games are rated and impact players ratings'),
        'position?': FromPositionFENSchema,
        'berserkable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Whether the players can use berserk. Only allowed if clockIncrement <= clockTime * 2',
          ),
        'streakable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('After 2 wins, consecutive wins grant 4 points instead of 2.'),
        'hasChat?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether the players can discuss in a chat'),
        'description?': type('string').describe(
          'Anything you want to tell players about the tournament',
        ),
        'password?': type('string').describe(
          'Make the tournament private, and restrict access with a password',
        ),
        'conditions.minRating.rating?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .pipe(
            type.enumerated(
              1000,
              1100,
              1200,
              1300,
              1400,
              1500,
              1600,
              1700,
              1800,
              1900,
              2000,
              2100,
              2200,
              2300,
              2400,
              2500,
              2600,
            ),
          )
          .describe('Minimum rating to join. Leave empty to let everyone join the tournament.'),
        'conditions.maxRating.rating?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .pipe(
            type.enumerated(
              2200,
              2100,
              2000,
              1900,
              1800,
              1700,
              1600,
              1500,
              1400,
              1300,
              1200,
              1100,
              1000,
              900,
              800,
            ),
          )
          .describe(
            'Maximum rating to join. Based on best rating reached in the last 7 days. Leave empty to let everyone join the tournament.',
          ),
        'conditions.nbRatedGame.nb?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 5 | 10 | 15 | 20 | 30 | 40 | 50 | 75 | 100 | 150 | 200')
          .describe('Minimum number of rated games required to join.'),
        'conditions.allowList?': type('string').describe(
          'Predefined list of usernames that are allowed to join, separated by commas.\nIf this list is non-empty, then usernames absent from this list will be forbidden to join.\nAdding `%titled` to the list additionally allows any titled player to join.\nExample: `thibault,german11,%titled`\n',
        ),
        'conditions.bots?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether bots are allowed to join the tournament.'),
        'conditions.accountAge?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 3 | 7 | 14 | 30 | 60 | 90 | 180 | 365 | 730 | 1095')
          .describe('Minium account age in days required to join.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tournament/:id/join',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'form',
      type({
        'password?': type('string').describe(
          'The tournament password, if one is required.\nCan also be a [user-specific entry code](https://github.com/lichess-org/api-demo/tree/master/example/tournament-entry-code)\ngenerated and shared by the organizer.\n',
        ),
        'team?': type('string').describe(
          'The team to join the tournament with, for team battle tournaments',
        ),
        'pairMeAsap?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'If the tournament is started, attempt to pair the user,\neven if they are not connected to the tournament page.\nThis expires after one minute, to avoid pairing a user who is long gone.\nYou may call "join" again to extend the waiting.\n',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/tournament/:id/withdraw', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/api/tournament/:id/terminate', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/tournament/team-battle/:id',
    sValidator(
      'param',
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        teams: type('string').describe(
          'All team IDs of the team battle, separated by commas.\nMake sure to always send the full list.\nTeams that are not in the list will be removed from the team battle.\nExample: `coders,zhigalko_sergei-fan-club,hhSwTKZv`\n',
        ),
        nbLeaders: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Number team leaders per team.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tournament/:id/games',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'player?': 'string',
        'moves?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pgnInJson?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'tags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'clocks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'evals?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'accuracy?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opening?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'division?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'accept?': "'application/x-chess-pgn' | 'application/x-ndjson'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tournament/:id/results',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'nb?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'sheet?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/tournament/:id/teams', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/user/:username/tournament/created',
    sValidator('param', type({ username: 'string' })),
    sValidator(
      'query',
      type({
        'nb?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'status?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('10 | 20 | 30'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/:username/tournament/played',
    sValidator('param', type({ username: 'string' })),
    sValidator(
      'query',
      type({
        'nb?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'performance?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/swiss/new/:teamId',
    sValidator('param', type({ teamId: 'string' })),
    sValidator(
      'form',
      type({
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
          .describe('The tournament name. Leave empty to get a random Grandmaster name'),
        'clock.limit': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .pipe(
            type.enumerated(
              0,
              15,
              30,
              45,
              60,
              90,
              120,
              180,
              240,
              300,
              360,
              420,
              480,
              600,
              900,
              1200,
              1500,
              1800,
              2400,
              3000,
              3600,
              4200,
              4800,
              5400,
              6000,
              6600,
              7200,
              7800,
              8400,
              9000,
              9600,
              10200,
              10800,
            ),
          )
          .describe('Clock initial time in seconds'),
        'clock.increment': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 120')
          .describe('Clock increment in seconds'),
        nbRounds: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 3 & number.integer <= 100')
          .describe('Maximum number of rounds to play'),
        'startsAt?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Timestamp in milliseconds to start the tournament at a given date and time. By default, it starts 10 minutes after creation.',
          ),
        'roundInterval?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .pipe(
            type.enumerated(
              -1,
              5,
              10,
              20,
              30,
              45,
              60,
              120,
              180,
              300,
              600,
              900,
              1200,
              1800,
              2700,
              3600,
              86400,
              172800,
              604800,
              99999999,
            ),
          )
          .describe(
            'How long to wait between each round, in seconds.\nSet to 99999999 to manually schedule each round from the tournament UI.\nIf empty or -1, a sensible value is picked automatically.\n',
          ),
        'variant?': VariantKeySchema,
        'position?': SwissFromPositionFENSchema,
        'description?': type('string').describe(
          'Anything you want to tell players about the tournament',
        ),
        'rated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Games are rated and impact players ratings'),
        'password?': type('string').describe(
          'Make the tournament private and restrict access with a password.',
        ),
        'forbiddenPairings?': type('string').describe(
          'Usernames of players that must not play together.\nTwo usernames per line, separated by a space.\n',
        ),
        'manualPairings?': type('string').describe(
          'Manual pairings for the next round.\nTwo usernames per line, separated by a space. Example:\n```\nPlayerA PlayerB\nPlayerC PlayerD\n```\nTo give a bye (1 point) to a player instead of a pairing, add a line like so:\n```\nPlayerE 1\n```\nMissing players will be considered absent and get zero points.\n',
        ),
        'chatFor?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 10 | 20 | 30')
          .describe(
            'Who can read and write in the chat.\n- 0  = No-one\n- 10 = Only team leaders\n- 20 = Only team members\n- 30 = All Lichess players\n',
          ),
        'conditions.minRating.rating?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .pipe(
            type.enumerated(
              1000,
              1100,
              1200,
              1300,
              1400,
              1500,
              1600,
              1700,
              1800,
              1900,
              2000,
              2100,
              2200,
              2300,
              2400,
              2500,
              2600,
            ),
          )
          .describe('Minimum rating to join. Leave empty to let everyone join the tournament.'),
        'conditions.maxRating.rating?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .pipe(
            type.enumerated(
              2200,
              2100,
              2000,
              1900,
              1800,
              1700,
              1600,
              1500,
              1400,
              1300,
              1200,
              1100,
              1000,
              900,
              800,
            ),
          )
          .describe(
            'Maximum rating to join. Based on best rating reached in the last 7 days. Leave empty to let everyone join the tournament.',
          ),
        'conditions.nbRatedGame.nb?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 200')
          .describe('Minimum number of rated games required to join.'),
        'conditions.playYourGames?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "Only let players join if they have played their last swiss game.\nIf they failed to show up in a recent swiss event, they won't be able to enter yours.\nThis results in a better swiss experience for the players who actually show up.\n",
          ),
        'conditions.allowList?': type('string').describe(
          'Predefined list of usernames that are allowed to join, separated by commas.\nIf this list is non-empty, then usernames absent from this list will be forbidden to join.\nAdding `%titled` to the list additionally allows any titled player to join.\nExample: `thibault,german11,%titled`\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/swiss/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/swiss/:id/edit',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'form',
      type({
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
          .describe('The tournament name. Leave empty to get a random Grandmaster name'),
        'clock.limit': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .pipe(
            type.enumerated(
              0,
              15,
              30,
              45,
              60,
              90,
              120,
              180,
              240,
              300,
              360,
              420,
              480,
              600,
              900,
              1200,
              1500,
              1800,
              2400,
              3000,
              3600,
              4200,
              4800,
              5400,
              6000,
              6600,
              7200,
              7800,
              8400,
              9000,
              9600,
              10200,
              10800,
            ),
          )
          .describe('Clock initial time in seconds'),
        'clock.increment': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 120')
          .describe('Clock increment in seconds'),
        nbRounds: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 3 & number.integer <= 100')
          .describe('Maximum number of rounds to play'),
        'startsAt?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Timestamp in milliseconds to start the tournament at a given date and time. By default, it starts 10 minutes after creation.',
          ),
        'roundInterval?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .pipe(
            type.enumerated(
              -1,
              5,
              10,
              20,
              30,
              45,
              60,
              120,
              180,
              300,
              600,
              900,
              1200,
              1800,
              2700,
              3600,
              86400,
              172800,
              604800,
              99999999,
            ),
          )
          .describe(
            'How long to wait between each round, in seconds.\nSet to 99999999 to manually schedule each round from the tournament UI, or [with the API](#tag/tournaments-swiss/POST/api/swiss/{id}/schedule-next-round).\nIf empty or -1, a sensible value is picked automatically.\n',
          ),
        'variant?': VariantKeySchema,
        'position?': SwissFromPositionFENSchema,
        'description?': type('string').describe(
          'Anything you want to tell players about the tournament',
        ),
        'rated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Games are rated and impact players ratings'),
        'password?': type('string').describe(
          'Make the tournament private and restrict access with a password.',
        ),
        'forbiddenPairings?': type('string').describe(
          'Usernames of players that must not play together.\nTwo usernames per line, separated by a space.\n',
        ),
        'manualPairings?': type('string').describe(
          'Manual pairings for the next round.\nTwo usernames per line, separated by a space.\nPresent players without a valid pairing will be given a bye, which is worth 1 point.\nForfeited players will get 0 points.\n',
        ),
        'chatFor?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 10 | 20 | 30')
          .describe(
            'Who can read and write in the chat.\n- 0  = No-one\n- 10 = Only team leaders\n- 20 = Only team members\n- 30 = All Lichess players\n',
          ),
        'conditions.minRating.rating?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .pipe(
            type.enumerated(
              1000,
              1100,
              1200,
              1300,
              1400,
              1500,
              1600,
              1700,
              1800,
              1900,
              2000,
              2100,
              2200,
              2300,
              2400,
              2500,
              2600,
            ),
          )
          .describe('Minimum rating to join. Leave empty to let everyone join the tournament.'),
        'conditions.maxRating.rating?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .pipe(
            type.enumerated(
              2200,
              2100,
              2000,
              1900,
              1800,
              1700,
              1600,
              1500,
              1400,
              1300,
              1200,
              1100,
              1000,
              900,
              800,
            ),
          )
          .describe(
            'Maximum rating to join. Based on best rating reached in the last 7 days. Leave empty to let everyone join the tournament.',
          ),
        'conditions.nbRatedGame.nb?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 200')
          .describe('Minimum number of rated games required to join.'),
        'conditions.playYourGames?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "Only let players join if they have played their last swiss game.\nIf they failed to show up in a recent swiss event, they won't be able to enter yours.\nThis results in a better swiss experience for the players who actually show up.\n",
          ),
        'conditions.allowList?': type('string').describe(
          'Predefined list of usernames that are allowed to join, separated by commas.\nIf this list is non-empty, then usernames absent from this list will be forbidden to join.\nAdding `%titled` to the list additionally allows any titled player to join.\nExample: `thibault,german11,%titled`\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/swiss/:id/schedule-next-round',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'form',
      type({
        'date?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Timestamp in milliseconds to start the next round at a given date and time.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/swiss/:id/join',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'form',
      type({ 'password?': type('string').describe('The tournament password, if one is required') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/swiss/:id/withdraw', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/api/swiss/:id/terminate', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/swiss/:id/games',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'player?': 'string',
        'moves?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pgnInJson?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'tags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'clocks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'evals?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'accuracy?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opening?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'division?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'accept?': "'application/x-chess-pgn' | 'application/x-ndjson'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/swiss/:id/results',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'nb?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/team/:teamId/swiss',
    sValidator('param', type({ teamId: 'string' })),
    sValidator(
      'query',
      type({
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'status?': SwissStatusSchema,
        'createdBy?': 'string',
        'name?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/study/:studyId/:chapterId.pgn',
    sValidator(
      'param',
      type({
        studyId: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
        chapterId: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'clocks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'comments?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'variations?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'orientation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/study/:studyId.pgn',
    sValidator(
      'param',
      type({
        studyId: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'clocks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'comments?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'variations?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'orientation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/api/study/:studyId.pgn',
    sValidator(
      'param',
      type({
        studyId: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/study',
    sValidator(
      'form',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The study name.'),
        visibility: type("'public' | 'unlisted' | 'private'").describe(
          "Who can view the study.\n* `public`: Default. Anyone can view the study, it appears on public listings\n* `unlisted`: Only people with the link can view the study, it doesn't appear on public listings\n* `private`: Only the study members can view the study\n",
        ),
        'flair?': FlairSchema,
        computer: StudyUserSelectionSchema,
        explorer: StudyUserSelectionSchema,
        cloneable: StudyUserSelectionSchema,
        shareable: StudyUserSelectionSchema,
        chat: StudyUserSelectionSchema,
        'sticky?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Keep everyone on the same chapter and position.'),
        'description?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Add pinned study comment right under the board.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/study/:studyId/import-pgn',
    sValidator('param', type({ studyId: 'string' })),
    sValidator(
      'form',
      type({
        pgn: type('string').describe(
          'PGN to import. Can contain multiple games separated by 2 or more newlines.\n',
        ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(
            'Name of the new chapter.\nIf not specified, or if multiple chapters are created, the names will be inferred from the PGN tags.\n',
          ),
        'orientation?': type("'white' | 'black'").describe(
          'Board orientation.\nIf not specified, the orientation is automatically determined.\n',
        ),
        'variant?': VariantKeySchema,
        'mode?': type("'practice' | 'conceal' | 'gamebook'").describe(
          'Analysis mode.\nIf not specified, Normal analysis.\n* practice - Practise with Computer\n* conceal - Hide next moves\n* gamebook - Interactive lesson\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/study/:studyId/:chapterId/tags',
    sValidator(
      'param',
      type({
        studyId: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
        chapterId: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        pgn: type('string').describe(
          'PGN text containing the tags. Only the tags are used. Moves are just ignored.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/study/:studyId/:chapterId/moves',
    sValidator(
      'param',
      type({
        studyId: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
        chapterId: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        pgn: type('string').describe(
          "PGN text containing the moves that will replace the chapter's existing moves.\nAny provided tags are ignored.\n",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/study/by/:username/export.pgn',
    sValidator('param', type({ username: 'string' })),
    sValidator(
      'query',
      type({
        'clocks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'comments?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'variations?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'orientation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/study/by/:username',
    sValidator('param', type({ username: 'string' })),
    sValidator(
      'query',
      type({
        'topics?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/study/:studyId/:chapterId',
    sValidator(
      'param',
      type({
        studyId: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
        chapterId: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/broadcast',
    sValidator(
      'query',
      type({
        'nb?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'html?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'live?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/broadcast/top',
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 20'),
        'html?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/broadcast/by/:username',
    sValidator('param', type({ username: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'html?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/broadcast/search',
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 20'),
        'q?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/broadcast/:broadcastTournamentId',
    sValidator(
      'param',
      type({
        broadcastTournamentId: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/broadcast/:broadcastTournamentSlug/:broadcastRoundSlug/:broadcastRoundId',
    sValidator(
      'param',
      type({
        broadcastTournamentSlug: 'string',
        broadcastRoundSlug: 'string',
        broadcastRoundId: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/broadcast/round/:broadcastRoundId/reset',
    sValidator(
      'param',
      type({
        broadcastRoundId: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/broadcast/round/:broadcastRoundId/push',
    sValidator(
      'param',
      type({
        broadcastRoundId: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/stream/broadcast/round/:broadcastRoundId.pgn',
    sValidator(
      'param',
      type({
        broadcastRoundId: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'clocks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'comments?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/stream/broadcast/tour/:broadcastTourId.pgn',
    sValidator(
      'param',
      type({
        broadcastTourId: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'clocks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'comments?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/stream/broadcast/group/:broadcastGroupId.pgn',
    sValidator(
      'param',
      type({
        broadcastGroupId: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'clocks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'comments?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/broadcast/round/:broadcastRoundId.pgn',
    sValidator(
      'param',
      type({
        broadcastRoundId: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'clocks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'comments?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/broadcast/:broadcastTournamentId.pgn',
    sValidator(
      'param',
      type({
        broadcastTournamentId: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'clocks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'comments?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/broadcast/my-rounds',
    sValidator(
      'query',
      type({
        'nb?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/fide/player/:playerId',
    sValidator(
      'param',
      type({
        playerId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/fide/player/:playerId/ratings',
    sValidator(
      'param',
      type({
        playerId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/fide/player', sValidator('query', type({ q: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/simul', (c) => { throw new Error('Not implemented') })
  .get('/api/team/:teamId', sValidator('param', type({ teamId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/team/all',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/team/of/:username', sValidator('param', type({ username: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/team/search',
    sValidator(
      'query',
      type({
        'text?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/team/:teamId/users',
    sValidator('param', type({ teamId: 'string' })),
    sValidator(
      'query',
      type({
        'full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/team/:teamId/arena',
    sValidator('param', type({ teamId: 'string' })),
    sValidator(
      'query',
      type({
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'status?': ArenaStatusNameSchema,
        'createdBy?': 'string',
        'name?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/team/:teamId/requests',
    sValidator('param', type({ teamId: 'string' })),
    sValidator(
      'query',
      type({
        'declined?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/team/:teamId/request/:userId/accept',
    sValidator('param', type({ teamId: 'string', userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/team/:teamId/request/:userId/decline',
    sValidator('param', type({ teamId: 'string', userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/team/:teamId/kick/:userId',
    sValidator('param', type({ teamId: 'string', userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/streamer/live', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/crosstable/:user1/:user2',
    sValidator('param', type({ user1: 'string', user2: 'string' })),
    sValidator(
      'query',
      type({
        'matchup?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/player/autocomplete',
    sValidator(
      'query',
      type({
        term: type('string').narrow(
          (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
        ),
        'exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'object?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'names?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'friend?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'team?': 'string',
        'tour?': 'string',
        'swiss?': 'string',
        'teacher?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/user/:username/note', sValidator('param', type({ username: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/user/:username/note',
    sValidator('param', type({ username: 'string' })),
    sValidator('form', type({ text: type('string').describe('The contents of the note') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/rel/following', (c) => { throw new Error('Not implemented') })
  .post('/api/rel/follow/:username', sValidator('param', type({ username: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/api/rel/unfollow/:username', sValidator('param', type({ username: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/api/rel/block/:username', sValidator('param', type({ username: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/api/rel/unblock/:username', sValidator('param', type({ username: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/stream/event', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/board/seek',
    sValidator(
      'form',
      type(
        type({
          'rated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Whether the game is rated and impacts players ratings.'),
          'variant?': VariantKeySchema,
          'ratingRange?': type('string').describe(
            'The rating range of potential opponents. Better left empty.\nExample: 1500-1800\n',
          ),
        }),
      ).and(
        type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type({
              time: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .to('number >= 0 & number <= 180')
                .describe('Clock initial time in minutes. Required for real-time seeks.'),
              increment: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0 & number.integer <= 180')
                .describe('Clock increment in seconds. Required for real-time seeks.'),
              'color?': ChallengeColorSchema.describe(
                'The color to play. Better left empty to automatically get 50% white.',
              ),
            }),
            type({
              days: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('1 | 2 | 3 | 5 | 7 | 10 | 14')
                .describe('Days per turn. Required for correspondence seeks.'),
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/board/game/stream/:gameId', sValidator('param', type({ gameId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/board/game/:gameId/move/:move',
    sValidator('param', type({ gameId: 'string', move: 'string' })),
    sValidator(
      'query',
      type({
        'offeringDraw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/board/game/:gameId/chat', sValidator('param', type({ gameId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/board/game/:gameId/chat',
    sValidator('param', type({ gameId: 'string' })),
    sValidator('form', type({ room: "'player' | 'spectator'", text: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/board/game/:gameId/abort', sValidator('param', type({ gameId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/board/game/:gameId/resign',
    sValidator('param', type({ gameId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/board/game/:gameId/draw/:accept',
    sValidator(
      'param',
      type({
        gameId: 'string',
        accept: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            type("'yes'"),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/board/game/:gameId/takeback/:accept',
    sValidator(
      'param',
      type({
        gameId: 'string',
        accept: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            type("'yes'"),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/board/game/:gameId/claim-victory',
    sValidator('param', type({ gameId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/board/game/:gameId/claim-draw',
    sValidator('param', type({ gameId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/board/game/:gameId/berserk',
    sValidator('param', type({ gameId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/bot/online',
    sValidator(
      'query',
      type({
        'nb?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 512'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/bot/account/upgrade', (c) => { throw new Error('Not implemented') })
  .get('/api/bot/game/stream/:gameId', sValidator('param', type({ gameId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/bot/game/:gameId/move/:move',
    sValidator('param', type({ gameId: 'string', move: 'string' })),
    sValidator(
      'query',
      type({
        'offeringDraw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/bot/game/:gameId/chat', sValidator('param', type({ gameId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/bot/game/:gameId/chat',
    sValidator('param', type({ gameId: 'string' })),
    sValidator('form', type({ room: "'player' | 'spectator'", text: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/bot/game/:gameId/abort', sValidator('param', type({ gameId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/api/bot/game/:gameId/resign', sValidator('param', type({ gameId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/bot/game/:gameId/draw/:accept',
    sValidator(
      'param',
      type({
        gameId: 'string',
        accept: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            type("'yes'"),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/bot/game/:gameId/takeback/:accept',
    sValidator(
      'param',
      type({
        gameId: 'string',
        accept: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            type("'yes'"),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/bot/game/:gameId/claim-victory',
    sValidator('param', type({ gameId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/bot/game/:gameId/claim-draw',
    sValidator('param', type({ gameId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/challenge', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/challenge/:username',
    sValidator('param', type({ username: 'string' })),
    sValidator(
      'form',
      type(
        type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type({
              'clock.limit': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0 & number.integer <= 10800')
                .describe(
                  'Clock initial time in seconds. If empty, a correspondence game is created. Valid values are 0, 15, 30, 45, 60, 90, and any multiple of 60 up to 10800 (3 hours).',
                ),
              'clock.increment': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0 & number.integer <= 60')
                .describe(
                  'Clock increment in seconds. If empty, a correspondence game is created.',
                ),
            }),
            type({
              days: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('1 | 2 | 3 | 5 | 7 | 10 | 14')
                .describe(
                  'Days per move, for correspondence games. Clock settings must be omitted.',
                ),
            }),
            type({}),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      ).and(
        type({
          'rated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Game is rated and impacts players ratings'),
          'color?': ChallengeColorSchema.describe('Which color you get to play'),
          'variant?': VariantKeySchema,
          'fen?': FromPositionFENSchema,
          'keepAliveStream?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'If set, the response is streamed as [ndjson](#description/streaming-with-nd-json).\nThe challenge is kept alive until the connection is closed by the client.\nWhen the challenge is accepted, declined or canceled, a message of the form `{"done":"accepted"}` is sent,\nthen the connection is closed by the server.\nIf not set, the response is not streamed, and the challenge expires after 20s if not accepted.\n',
            ),
          'rules?': type(
            "'noAbort' | 'noRematch' | 'noGiveTime' | 'noClaimWin' | 'noEarlyDraw'",
          ).describe('Extra game rules separated by commas.\nExample: `noAbort,noRematch`\n'),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/challenge/:challengeId/show',
    sValidator('param', type({ challengeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/challenge/:challengeId/accept',
    sValidator('param', type({ challengeId: 'string' })),
    sValidator('query', type({ 'color?': "'white' | 'black'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/challenge/:challengeId/decline',
    sValidator('param', type({ challengeId: 'string' })),
    sValidator(
      'form',
      type({
        'reason?': type(
          "'generic' | 'later' | 'tooFast' | 'tooSlow' | 'timeControl' | 'rated' | 'casual' | 'standard' | 'variant' | 'noBot' | 'onlyBot'",
        ).describe(
          "Reason the challenge was declined. Only the values listed below are accepted; any other value falls back to `generic`. The reason will be translated to the player's language.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/challenge/:challengeId/cancel',
    sValidator('param', type({ challengeId: 'string' })),
    sValidator('query', type({ 'opponentToken?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/challenge/ai',
    sValidator(
      'form',
      type({
        level: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 8')
          .describe('AI strength'),
        'clock.limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 10800')
          .describe('Clock initial time in seconds. If empty, a correspondence game is created.'),
        'clock.increment?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 60')
          .describe('Clock increment in seconds. If empty, a correspondence game is created.'),
        'days?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3 | 5 | 7 | 10 | 14')
          .describe('Days per move, for correspondence games. Clock settings must be omitted.'),
        'color?': ChallengeColorSchema.describe('Which color you get to play'),
        'variant?': VariantKeySchema,
        'fen?': FromPositionFENSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/challenge/open',
    sValidator(
      'form',
      type({
        'rated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Game is rated and impacts players ratings'),
        'clock.limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 10800')
          .describe('Clock initial time in seconds. If empty, a correspondence game is created.'),
        'clock.increment?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 60')
          .describe('Clock increment in seconds. If empty, a correspondence game is created.'),
        'days?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3 | 5 | 7 | 10 | 14')
          .describe('Days per turn. For correspondence challenges.'),
        'variant?': VariantKeySchema,
        'fen?': FromPositionFENSchema,
        'name?': type('string').describe(
          'Optional name for the challenge, that players will see on the challenge page.',
        ),
        'rules?': type(
          "'noRematch' | 'noGiveTime' | 'noClaimWin' | 'noEarlyDraw' | 'noAbort'",
        ).describe(
          'Extra game rules separated by commas.\nExample: `noRematch,noGiveTime`\nThe `noAbort` rule is available for Lichess admins only\n',
        ),
        'users?': type('string').describe(
          'Optional pair of usernames, separated by a comma.\nIf set, only these users will be allowed to join the game.\nThe first username gets the white pieces.\nExample: `Username1,Username2`\n',
        ),
        'expiresAt?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            "Timestamp in milliseconds to expire the challenge. Defaults to 24h after creation. Can't be more than 2 weeks after creation.",
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/challenge/:gameId/start-clocks',
    sValidator('param', type({ gameId: type('string').describe('ID of the game') })),
    sValidator('query', type({ token1: 'string', 'token2?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/bulk-pairing', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/bulk-pairing',
    sValidator(
      'form',
      type({
        'players?': type('string').describe(
          'OAuth tokens of all the players to pair, with the syntax `tokenOfWhitePlayerInGame1:tokenOfBlackPlayerInGame1,tokenOfWhitePlayerInGame2:tokenOfBlackPlayerInGame2,...`.\nThe 2 tokens of the players of a game are separated with `:`. The first token gets the white pieces. Games are separated with `,`.\nUp to 1000 tokens can be sent, for a max of 500 games.\nEach token must be included at most once.\nExample: `token1:token2,token3:token4,token5:token6`\n',
        ),
        'clock.limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 10800')
          .describe('Clock initial time in seconds. Example: `600`\n'),
        'clock.increment?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 60')
          .describe('Clock increment in seconds. Example: `2`\n'),
        'days?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3 | 5 | 7 | 10 | 14')
          .describe('Days per turn. For correspondence games only.'),
        'pairAt?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Date at which the games will be created as a Unix timestamp in milliseconds.\nUp to 7 days in the future.\nOmit, or set to current date and time, to start the games immediately.\nExample: `1612289869919`\n',
          ),
        'startClocksAt?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Date at which the clocks will be automatically started as a Unix timestamp in milliseconds.\nUp to 7 days in the future.\nNote that the clocks can start earlier than specified, if players start making moves in the game.\nIf omitted, the clocks will not start automatically.\nExample: `1612289869919`\n',
          ),
        'rated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Game is rated and impacts players ratings'),
        'variant?': VariantKeySchema,
        'fen?': FromPositionFENSchema,
        'message?': type('string').describe(
          'Message that will be sent to each player, when the game is created.  It is sent from your user account.\n`{opponent}` and `{game}` are placeholders that will be replaced with the opponent and the game URLs.\nYou can omit this field to send the default message,\nbut if you set your own message, it must at least contain the `{game}` placeholder.\nYou can also disable messages entirely, by setting the template to `{noMessage}`. You will then need to notify the players yourself about their games.\n',
        ),
        'rules?': type(
          "'noAbort' | 'noRematch' | 'noGiveTime' | 'noClaimWin' | 'noEarlyDraw'",
        ).describe('Extra game rules separated by commas.\nExample: `noAbort,noRematch`\n'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/bulk-pairing/:id/start-clocks',
    sValidator('param', type({ id: type('string').describe('The ID of the bulk pairing') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/bulk-pairing/:id',
    sValidator('param', type({ id: type('string').describe('The ID of the bulk pairing') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/bulk-pairing/:id',
    sValidator('param', type({ id: type('string').describe('The ID of the bulk pairing') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/bulk-pairing/:id/games',
    sValidator('param', type({ id: type('string').describe('The ID of the bulk pairing') })),
    sValidator(
      'query',
      type({
        'moves?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pgnInJson?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'tags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'clocks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'evals?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'accuracy?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opening?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'division?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'literate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'accept?': "'application/x-chess-pgn' | 'application/x-ndjson'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/round/:gameId/add-time/:seconds',
    sValidator(
      'param',
      type({
        gameId: type('string').describe('ID of the game'),
        seconds: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 5 & number.integer <= 60'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/token/admin-challenge',
    sValidator(
      'form',
      type({
        users: type('string').describe('Usernames separated with commas'),
        description: type('string').describe('User visible description of the token'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cloud-eval',
    sValidator(
      'query',
      type({
        fen: 'string',
        'multiPv?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'variant?': VariantKeySchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/external-engine', (c) => { throw new Error('Not implemented') })
  .post('/api/external-engine', sValidator('json', ExternalEngineRegistrationSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/external-engine/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/external-engine/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', ExternalEngineRegistrationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/external-engine/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/external-engine/:id/analyse',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', type({ clientSecret: 'string', work: ExternalEngineWorkSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/external-engine/work',
    sValidator('json', type({ providerSecret: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/external-engine/work/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/token',
    sValidator(
      'form',
      type({
        'grant_type?': "'authorization_code'",
        'code?': type('string').describe(
          'The authorization code that was sent in the `code` parameter to your `redirect_uri`.',
        ),
        'code_verifier?': type('string').describe(
          'A `code_challenge` was used to request the authorization code. This must be the `code_verifier` it was derived from.',
        ),
        'redirect_uri?': type('string').describe(
          'Must match the `redirect_uri` used to request the authorization code.',
        ),
        'client_id?': type('string').describe(
          'Must match the `client_id` used to request the authorization code.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/token', (c) => { throw new Error('Not implemented') })
  .post('/api/token/test', (c) => { throw new Error('Not implemented') })
