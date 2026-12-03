import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator('param', Type.Object({ encryptedPUUID: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/champion-mastery/v4/champion-masteries/by-puuid/:encryptedPUUID/by-champion/:championId',
    tbValidator(
      'param',
      Type.Object({
        encryptedPUUID: Type.String(),
        championId: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/champion-mastery/v4/champion-masteries/by-puuid/:encryptedPUUID/top',
    tbValidator('param', Type.Object({ encryptedPUUID: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        count: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/champion-mastery/v4/scores/by-puuid/:encryptedPUUID',
    tbValidator('param', Type.Object({ encryptedPUUID: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/lol/platform/v3/champion-rotations', (c) => { throw new Error('Not implemented') })
  .get(
    '/lol/clash/v1/players/by-puuid/:puuid',
    tbValidator('param', Type.Object({ puuid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/clash/v1/teams/:teamId',
    tbValidator('param', Type.Object({ teamId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/lol/clash/v1/tournaments', (c) => { throw new Error('Not implemented') })
  .get(
    '/lol/clash/v1/tournaments/by-team/:teamId',
    tbValidator('param', Type.Object({ teamId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/clash/v1/tournaments/:tournamentId',
    tbValidator(
      'param',
      Type.Object({
        tournamentId: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/league-exp/v4/entries/:queue/:tier/:division',
    tbValidator(
      'param',
      Type.Object({
        queue: Type.Union([
          Type.Literal('RANKED_SOLO_5x5'),
          Type.Literal('RANKED_TFT'),
          Type.Literal('RANKED_FLEX_SR'),
          Type.Literal('RANKED_FLEX_TT'),
        ]),
        tier: Type.Union([
          Type.Literal('CHALLENGER'),
          Type.Literal('GRANDMASTER'),
          Type.Literal('MASTER'),
          Type.Literal('DIAMOND'),
          Type.Literal('EMERALD'),
          Type.Literal('PLATINUM'),
          Type.Literal('GOLD'),
          Type.Literal('SILVER'),
          Type.Literal('BRONZE'),
          Type.Literal('IRON'),
        ]),
        division: Type.Union([
          Type.Literal('I'),
          Type.Literal('II'),
          Type.Literal('III'),
          Type.Literal('IV'),
        ]),
      }),
    ),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/league/v4/challengerleagues/by-queue/:queue',
    tbValidator(
      'param',
      Type.Object({
        queue: Type.Union([
          Type.Literal('RANKED_SOLO_5x5'),
          Type.Literal('RANKED_FLEX_SR'),
          Type.Literal('RANKED_FLEX_TT'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/league/v4/entries/by-puuid/:encryptedPUUID',
    tbValidator('param', Type.Object({ encryptedPUUID: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/league/v4/entries/:queue/:tier/:division',
    tbValidator(
      'param',
      Type.Object({
        division: Type.Union([
          Type.Literal('I'),
          Type.Literal('II'),
          Type.Literal('III'),
          Type.Literal('IV'),
        ]),
        tier: Type.Union([
          Type.Literal('DIAMOND'),
          Type.Literal('EMERALD'),
          Type.Literal('PLATINUM'),
          Type.Literal('GOLD'),
          Type.Literal('SILVER'),
          Type.Literal('BRONZE'),
          Type.Literal('IRON'),
        ]),
        queue: Type.Union([
          Type.Literal('RANKED_SOLO_5x5'),
          Type.Literal('RANKED_FLEX_SR'),
          Type.Literal('RANKED_FLEX_TT'),
        ]),
      }),
    ),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/league/v4/grandmasterleagues/by-queue/:queue',
    tbValidator(
      'param',
      Type.Object({
        queue: Type.Union([
          Type.Literal('RANKED_SOLO_5x5'),
          Type.Literal('RANKED_FLEX_SR'),
          Type.Literal('RANKED_FLEX_TT'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/league/v4/masterleagues/by-queue/:queue',
    tbValidator(
      'param',
      Type.Object({
        queue: Type.Union([
          Type.Literal('RANKED_SOLO_5x5'),
          Type.Literal('RANKED_FLEX_SR'),
          Type.Literal('RANKED_FLEX_TT'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/lol/challenges/v1/challenges/config', (c) => { throw new Error('Not implemented') })
  .get('/lol/challenges/v1/challenges/percentiles', (c) => { throw new Error('Not implemented') })
  .get(
    '/lol/challenges/v1/challenges/:challengeId/config',
    tbValidator(
      'param',
      Type.Object({
        challengeId: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/challenges/v1/challenges/:challengeId/leaderboards/by-level/:level',
    tbValidator(
      'param',
      Type.Object({
        level: Type.Union([
          Type.Literal('NONE'),
          Type.Literal('IRON'),
          Type.Literal('BRONZE'),
          Type.Literal('SILVER'),
          Type.Literal('GOLD'),
          Type.Literal('PLATINUM'),
          Type.Literal('DIAMOND'),
          Type.Literal('MASTER'),
          Type.Literal('GRANDMASTER'),
          Type.Literal('CHALLENGER'),
          Type.Literal('HIGHEST_NOT_LEADERBOARD_ONLY'),
          Type.Literal('HIGHEST'),
          Type.Literal('LOWEST'),
        ]),
        challengeId: Codec(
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
    tbValidator(
      'query',
      Type.Object({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/challenges/v1/challenges/:challengeId/percentiles',
    tbValidator(
      'param',
      Type.Object({
        challengeId: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/challenges/v1/player-data/:puuid',
    tbValidator('param', Type.Object({ puuid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/rso-match/v1/matches/ids',
    tbValidator(
      'query',
      Type.Object({
        count: Type.Optional(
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
        start: Type.Optional(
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
        type: Type.Optional(
          Type.Union([
            Type.Literal('ranked'),
            Type.Literal('normal'),
            Type.Literal('tourney'),
            Type.Literal('tutorial'),
          ]),
        ),
        queue: Type.Optional(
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
        endTime: Type.Optional(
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
        startTime: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/rso-match/v1/matches/:matchId',
    tbValidator('param', Type.Object({ matchId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/rso-match/v1/matches/:matchId/timeline',
    tbValidator('param', Type.Object({ matchId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/lol/status/v4/platform-data', (c) => { throw new Error('Not implemented') })
  .get(
    '/lol/match/v5/matches/by-puuid/:puuid/ids',
    tbValidator('param', Type.Object({ puuid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        startTime: Type.Optional(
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
        endTime: Type.Optional(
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
        queue: Type.Optional(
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
        type: Type.Optional(
          Type.Union([
            Type.Literal('ranked'),
            Type.Literal('normal'),
            Type.Literal('tourney'),
            Type.Literal('tutorial'),
          ]),
        ),
        start: Type.Optional(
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
        count: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get('/lol/match/v5/matches/replays', (c) => { throw new Error('Not implemented') })
  .get(
    '/lol/match/v5/matches/:matchId',
    tbValidator('param', Type.Object({ matchId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/match/v5/matches/:matchId/timeline',
    tbValidator('param', Type.Object({ matchId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/spectator/tft/v5/active-games/by-puuid/:encryptedPUUID',
    tbValidator('param', Type.Object({ encryptedPUUID: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/spectator/v5/active-games/by-summoner/:encryptedPUUID',
    tbValidator('param', Type.Object({ encryptedPUUID: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/summoner/v4/summoners/by-puuid/:encryptedPUUID',
    tbValidator('param', Type.Object({ encryptedPUUID: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/lol/summoner/v4/summoners/me', (c) => { throw new Error('Not implemented') })
  .post(
    '/lol/tournament-stub/v5/codes',
    tbValidator(
      'query',
      Type.Object({
        count: Type.Optional(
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
        tournamentId: Codec(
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
    tbValidator('json', TournamentStubV5TournamentCodeParametersV5Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/tournament-stub/v5/codes/:tournamentCode',
    tbValidator('param', Type.Object({ tournamentCode: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/tournament-stub/v5/lobby-events/by-code/:tournamentCode',
    tbValidator('param', Type.Object({ tournamentCode: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lol/tournament-stub/v5/providers',
    tbValidator('json', TournamentStubV5ProviderRegistrationParametersV5Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lol/tournament-stub/v5/tournaments',
    tbValidator('json', TournamentStubV5TournamentRegistrationParametersV5Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lol/tournament/v5/codes',
    tbValidator(
      'query',
      Type.Object({
        tournamentId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        count: Type.Optional(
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
    tbValidator('json', TournamentV5TournamentCodeParametersV5Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/tournament/v5/codes/:tournamentCode',
    tbValidator('param', Type.Object({ tournamentCode: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lol/tournament/v5/codes/:tournamentCode',
    tbValidator('param', Type.Object({ tournamentCode: Type.String() })),
    tbValidator('json', TournamentV5TournamentCodeUpdateParametersV5Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/tournament/v5/games/by-code/:tournamentCode',
    tbValidator('param', Type.Object({ tournamentCode: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/tournament/v5/lobby-events/by-code/:tournamentCode',
    tbValidator('param', Type.Object({ tournamentCode: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lol/tournament/v5/providers',
    tbValidator('json', TournamentV5ProviderRegistrationParametersV5Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lol/tournament/v5/tournaments',
    tbValidator('json', TournamentV5TournamentRegistrationParametersV5Schema),
    (c) => { throw new Error('Not implemented') },
  )
