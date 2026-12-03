import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  TournamentStubV5TournamentCodeParametersV5Schema,
  TournamentStubV5ProviderRegistrationParametersV5Schema,
  TournamentStubV5TournamentRegistrationParametersV5Schema,
  TournamentV5TournamentCodeParametersV5Schema,
  TournamentV5TournamentCodeUpdateParametersV5Schema,
  TournamentV5ProviderRegistrationParametersV5Schema,
  TournamentV5TournamentRegistrationParametersV5Schema,
} from '../components'

export const lolHandler = new Hono()
  .get(
    '/lol/champion-mastery/v4/champion-masteries/by-puuid/:encryptedPUUID',
    sValidator('param', v.object({ encryptedPUUID: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/champion-mastery/v4/champion-masteries/by-puuid/:encryptedPUUID/by-champion/:championId',
    sValidator(
      'param',
      v.object({
        encryptedPUUID: v.string(),
        championId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/champion-mastery/v4/champion-masteries/by-puuid/:encryptedPUUID/top',
    sValidator('param', v.object({ encryptedPUUID: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          count: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/champion-mastery/v4/scores/by-puuid/:encryptedPUUID',
    sValidator('param', v.object({ encryptedPUUID: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/lol/platform/v3/champion-rotations', (c) => { throw new Error('Not implemented') })
  .get(
    '/lol/clash/v1/players/by-puuid/:puuid',
    sValidator('param', v.object({ puuid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/clash/v1/teams/:teamId',
    sValidator('param', v.object({ teamId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/lol/clash/v1/tournaments', (c) => { throw new Error('Not implemented') })
  .get(
    '/lol/clash/v1/tournaments/by-team/:teamId',
    sValidator('param', v.object({ teamId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/clash/v1/tournaments/:tournamentId',
    sValidator(
      'param',
      v.object({
        tournamentId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/league-exp/v4/entries/:queue/:tier/:division',
    sValidator(
      'param',
      v.object({
        queue: v.picklist(['RANKED_SOLO_5x5', 'RANKED_TFT', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT']),
        tier: v.picklist([
          'CHALLENGER',
          'GRANDMASTER',
          'MASTER',
          'DIAMOND',
          'EMERALD',
          'PLATINUM',
          'GOLD',
          'SILVER',
          'BRONZE',
          'IRON',
        ]),
        division: v.picklist(['I', 'II', 'III', 'IV']),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/league/v4/challengerleagues/by-queue/:queue',
    sValidator(
      'param',
      v.object({ queue: v.picklist(['RANKED_SOLO_5x5', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT']) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/league/v4/entries/by-puuid/:encryptedPUUID',
    sValidator('param', v.object({ encryptedPUUID: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/league/v4/entries/:queue/:tier/:division',
    sValidator(
      'param',
      v.object({
        division: v.picklist(['I', 'II', 'III', 'IV']),
        tier: v.picklist(['DIAMOND', 'EMERALD', 'PLATINUM', 'GOLD', 'SILVER', 'BRONZE', 'IRON']),
        queue: v.picklist(['RANKED_SOLO_5x5', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT']),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/league/v4/grandmasterleagues/by-queue/:queue',
    sValidator(
      'param',
      v.object({ queue: v.picklist(['RANKED_SOLO_5x5', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT']) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/league/v4/masterleagues/by-queue/:queue',
    sValidator(
      'param',
      v.object({ queue: v.picklist(['RANKED_SOLO_5x5', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT']) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/lol/challenges/v1/challenges/config', (c) => { throw new Error('Not implemented') })
  .get('/lol/challenges/v1/challenges/percentiles', (c) => { throw new Error('Not implemented') })
  .get(
    '/lol/challenges/v1/challenges/:challengeId/config',
    sValidator(
      'param',
      v.object({
        challengeId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/challenges/v1/challenges/:challengeId/leaderboards/by-level/:level',
    sValidator(
      'param',
      v.object({
        level: v.picklist([
          'NONE',
          'IRON',
          'BRONZE',
          'SILVER',
          'GOLD',
          'PLATINUM',
          'DIAMOND',
          'MASTER',
          'GRANDMASTER',
          'CHALLENGER',
          'HIGHEST_NOT_LEADERBOARD_ONLY',
          'HIGHEST',
          'LOWEST',
        ]),
        challengeId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/challenges/v1/challenges/:challengeId/percentiles',
    sValidator(
      'param',
      v.object({
        challengeId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/challenges/v1/player-data/:puuid',
    sValidator('param', v.object({ puuid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/rso-match/v1/matches/ids',
    sValidator(
      'query',
      v.partial(
        v.object({
          count: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          start: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          type: v.picklist(['ranked', 'normal', 'tourney', 'tutorial']),
          queue: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          endTime: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          startTime: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/rso-match/v1/matches/:matchId',
    sValidator('param', v.object({ matchId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/rso-match/v1/matches/:matchId/timeline',
    sValidator('param', v.object({ matchId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/lol/status/v4/platform-data', (c) => { throw new Error('Not implemented') })
  .get(
    '/lol/match/v5/matches/by-puuid/:puuid/ids',
    sValidator('param', v.object({ puuid: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          startTime: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          endTime: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          queue: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          type: v.picklist(['ranked', 'normal', 'tourney', 'tutorial']),
          start: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          count: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/lol/match/v5/matches/replays', (c) => { throw new Error('Not implemented') })
  .get(
    '/lol/match/v5/matches/:matchId',
    sValidator('param', v.object({ matchId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/match/v5/matches/:matchId/timeline',
    sValidator('param', v.object({ matchId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/spectator/tft/v5/active-games/by-puuid/:encryptedPUUID',
    sValidator('param', v.object({ encryptedPUUID: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/spectator/v5/active-games/by-summoner/:encryptedPUUID',
    sValidator('param', v.object({ encryptedPUUID: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/summoner/v4/summoners/by-puuid/:encryptedPUUID',
    sValidator('param', v.object({ encryptedPUUID: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/lol/summoner/v4/summoners/me', (c) => { throw new Error('Not implemented') })
  .post(
    '/lol/tournament-stub/v5/codes',
    sValidator(
      'query',
      v.object({
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        tournamentId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', TournamentStubV5TournamentCodeParametersV5Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/tournament-stub/v5/codes/:tournamentCode',
    sValidator('param', v.object({ tournamentCode: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/tournament-stub/v5/lobby-events/by-code/:tournamentCode',
    sValidator('param', v.object({ tournamentCode: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lol/tournament-stub/v5/providers',
    sValidator('json', TournamentStubV5ProviderRegistrationParametersV5Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lol/tournament-stub/v5/tournaments',
    sValidator('json', TournamentStubV5TournamentRegistrationParametersV5Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lol/tournament/v5/codes',
    sValidator(
      'query',
      v.object({
        tournamentId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    ),
    sValidator('json', TournamentV5TournamentCodeParametersV5Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/tournament/v5/codes/:tournamentCode',
    sValidator('param', v.object({ tournamentCode: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lol/tournament/v5/codes/:tournamentCode',
    sValidator('param', v.object({ tournamentCode: v.string() })),
    sValidator('json', TournamentV5TournamentCodeUpdateParametersV5Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/tournament/v5/games/by-code/:tournamentCode',
    sValidator('param', v.object({ tournamentCode: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/tournament/v5/lobby-events/by-code/:tournamentCode',
    sValidator('param', v.object({ tournamentCode: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lol/tournament/v5/providers',
    sValidator('json', TournamentV5ProviderRegistrationParametersV5Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lol/tournament/v5/tournaments',
    sValidator('json', TournamentV5TournamentRegistrationParametersV5Schema),
    (c) => { throw new Error('Not implemented') },
  )
