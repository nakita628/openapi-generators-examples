import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('param', z.object({ encryptedPUUID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/champion-mastery/v4/champion-masteries/by-puuid/:encryptedPUUID/by-champion/:championId',
    sValidator(
      'param',
      z.object({
        encryptedPUUID: z.string(),
        championId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/champion-mastery/v4/champion-masteries/by-puuid/:encryptedPUUID/top',
    sValidator('param', z.object({ encryptedPUUID: z.string() })),
    sValidator(
      'query',
      z.object({
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/champion-mastery/v4/scores/by-puuid/:encryptedPUUID',
    sValidator('param', z.object({ encryptedPUUID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/lol/platform/v3/champion-rotations', (c) => { throw new Error('Not implemented') })
  .get(
    '/lol/clash/v1/players/by-puuid/:puuid',
    sValidator('param', z.object({ puuid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/clash/v1/teams/:teamId',
    sValidator('param', z.object({ teamId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/lol/clash/v1/tournaments', (c) => { throw new Error('Not implemented') })
  .get(
    '/lol/clash/v1/tournaments/by-team/:teamId',
    sValidator('param', z.object({ teamId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/clash/v1/tournaments/:tournamentId',
    sValidator(
      'param',
      z.object({
        tournamentId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/league-exp/v4/entries/:queue/:tier/:division',
    sValidator(
      'param',
      z.object({
        queue: z.enum(['RANKED_SOLO_5x5', 'RANKED_TFT', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT']),
        tier: z.enum([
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
        division: z.enum(['I', 'II', 'III', 'IV']),
      }),
    ),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/league/v4/challengerleagues/by-queue/:queue',
    sValidator(
      'param',
      z.object({ queue: z.enum(['RANKED_SOLO_5x5', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT']) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/league/v4/entries/by-puuid/:encryptedPUUID',
    sValidator('param', z.object({ encryptedPUUID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/league/v4/entries/:queue/:tier/:division',
    sValidator(
      'param',
      z.object({
        division: z.enum(['I', 'II', 'III', 'IV']),
        tier: z.enum(['DIAMOND', 'EMERALD', 'PLATINUM', 'GOLD', 'SILVER', 'BRONZE', 'IRON']),
        queue: z.enum(['RANKED_SOLO_5x5', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT']),
      }),
    ),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/league/v4/grandmasterleagues/by-queue/:queue',
    sValidator(
      'param',
      z.object({ queue: z.enum(['RANKED_SOLO_5x5', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT']) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/league/v4/masterleagues/by-queue/:queue',
    sValidator(
      'param',
      z.object({ queue: z.enum(['RANKED_SOLO_5x5', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT']) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/lol/challenges/v1/challenges/config', (c) => { throw new Error('Not implemented') })
  .get('/lol/challenges/v1/challenges/percentiles', (c) => { throw new Error('Not implemented') })
  .get(
    '/lol/challenges/v1/challenges/:challengeId/config',
    sValidator('param', z.object({ challengeId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/challenges/v1/challenges/:challengeId/leaderboards/by-level/:level',
    sValidator(
      'param',
      z.object({
        level: z.enum([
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
        challengeId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/challenges/v1/challenges/:challengeId/percentiles',
    sValidator('param', z.object({ challengeId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/challenges/v1/player-data/:puuid',
    sValidator('param', z.object({ puuid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/rso-match/v1/matches/ids',
    sValidator(
      'query',
      z.object({
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        type: z.enum(['ranked', 'normal', 'tourney', 'tutorial']).exactOptional(),
        queue: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/rso-match/v1/matches/:matchId',
    sValidator('param', z.object({ matchId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/rso-match/v1/matches/:matchId/timeline',
    sValidator('param', z.object({ matchId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/lol/status/v4/platform-data', (c) => { throw new Error('Not implemented') })
  .get(
    '/lol/match/v5/matches/by-puuid/:puuid/ids',
    sValidator('param', z.object({ puuid: z.string() })),
    sValidator(
      'query',
      z.object({
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        queue: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        type: z.enum(['ranked', 'normal', 'tourney', 'tutorial']).exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/lol/match/v5/matches/replays', (c) => { throw new Error('Not implemented') })
  .get(
    '/lol/match/v5/matches/:matchId',
    sValidator('param', z.object({ matchId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/match/v5/matches/:matchId/timeline',
    sValidator('param', z.object({ matchId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/spectator/tft/v5/active-games/by-puuid/:encryptedPUUID',
    sValidator('param', z.object({ encryptedPUUID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/spectator/v5/active-games/by-summoner/:encryptedPUUID',
    sValidator('param', z.object({ encryptedPUUID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/summoner/v4/summoners/by-puuid/:encryptedPUUID',
    sValidator('param', z.object({ encryptedPUUID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/lol/summoner/v4/summoners/me', (c) => { throw new Error('Not implemented') })
  .post(
    '/lol/tournament-stub/v5/codes',
    sValidator(
      'query',
      z.object({
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        tournamentId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', TournamentStubV5TournamentCodeParametersV5Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/tournament-stub/v5/codes/:tournamentCode',
    sValidator('param', z.object({ tournamentCode: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/tournament-stub/v5/lobby-events/by-code/:tournamentCode',
    sValidator('param', z.object({ tournamentCode: z.string() })),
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
      z.object({
        tournamentId: z.coerce.bigint().pipe(z.int64()),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', TournamentV5TournamentCodeParametersV5Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/tournament/v5/codes/:tournamentCode',
    sValidator('param', z.object({ tournamentCode: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lol/tournament/v5/codes/:tournamentCode',
    sValidator('param', z.object({ tournamentCode: z.string() })),
    sValidator('json', TournamentV5TournamentCodeUpdateParametersV5Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/tournament/v5/games/by-code/:tournamentCode',
    sValidator('param', z.object({ tournamentCode: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/tournament/v5/lobby-events/by-code/:tournamentCode',
    sValidator('param', z.object({ tournamentCode: z.string() })),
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
