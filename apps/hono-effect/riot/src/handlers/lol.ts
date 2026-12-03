import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ encryptedPUUID: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/champion-mastery/v4/champion-masteries/by-puuid/:encryptedPUUID/by-champion/:championId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          encryptedPUUID: Schema.String,
          championId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/champion-mastery/v4/champion-masteries/by-puuid/:encryptedPUUID/top',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ encryptedPUUID: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/champion-mastery/v4/scores/by-puuid/:encryptedPUUID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ encryptedPUUID: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/lol/platform/v3/champion-rotations', (c) => { throw new Error('Not implemented') })
  .get(
    '/lol/clash/v1/players/by-puuid/:puuid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ puuid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/clash/v1/teams/:teamId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/lol/clash/v1/tournaments', (c) => { throw new Error('Not implemented') })
  .get(
    '/lol/clash/v1/tournaments/by-team/:teamId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/clash/v1/tournaments/:tournamentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tournamentId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/league-exp/v4/entries/:queue/:tier/:division',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queue: Schema.Literals([
            'RANKED_SOLO_5x5',
            'RANKED_TFT',
            'RANKED_FLEX_SR',
            'RANKED_FLEX_TT',
          ]),
          tier: Schema.Literals([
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
          division: Schema.Literals(['I', 'II', 'III', 'IV']),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queue: Schema.Literals(['RANKED_SOLO_5x5', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/league/v4/entries/by-puuid/:encryptedPUUID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ encryptedPUUID: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/league/v4/entries/:queue/:tier/:division',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          division: Schema.Literals(['I', 'II', 'III', 'IV']),
          tier: Schema.Literals([
            'DIAMOND',
            'EMERALD',
            'PLATINUM',
            'GOLD',
            'SILVER',
            'BRONZE',
            'IRON',
          ]),
          queue: Schema.Literals(['RANKED_SOLO_5x5', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT']),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queue: Schema.Literals(['RANKED_SOLO_5x5', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/league/v4/masterleagues/by-queue/:queue',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queue: Schema.Literals(['RANKED_SOLO_5x5', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/lol/challenges/v1/challenges/config', (c) => { throw new Error('Not implemented') })
  .get('/lol/challenges/v1/challenges/percentiles', (c) => { throw new Error('Not implemented') })
  .get(
    '/lol/challenges/v1/challenges/:challengeId/config',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          challengeId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/challenges/v1/challenges/:challengeId/leaderboards/by-level/:level',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          level: Schema.Literals([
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
          challengeId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          challengeId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/challenges/v1/player-data/:puuid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ puuid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/rso-match/v1/matches/ids',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          start: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          type: Schema.optionalKey(Schema.Literals(['ranked', 'normal', 'tourney', 'tutorial'])),
          queue: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          endTime: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          startTime: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/rso-match/v1/matches/:matchId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ matchId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/rso-match/v1/matches/:matchId/timeline',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ matchId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/lol/status/v4/platform-data', (c) => { throw new Error('Not implemented') })
  .get(
    '/lol/match/v5/matches/by-puuid/:puuid/ids',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ puuid: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startTime: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          endTime: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          queue: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          type: Schema.optionalKey(Schema.Literals(['ranked', 'normal', 'tourney', 'tutorial'])),
          start: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/lol/match/v5/matches/replays', (c) => { throw new Error('Not implemented') })
  .get(
    '/lol/match/v5/matches/:matchId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ matchId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/match/v5/matches/:matchId/timeline',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ matchId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/spectator/tft/v5/active-games/by-puuid/:encryptedPUUID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ encryptedPUUID: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/spectator/v5/active-games/by-summoner/:encryptedPUUID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ encryptedPUUID: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/summoner/v4/summoners/by-puuid/:encryptedPUUID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ encryptedPUUID: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/lol/summoner/v4/summoners/me', (c) => { throw new Error('Not implemented') })
  .post(
    '/lol/tournament-stub/v5/codes',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          tournamentId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TournamentStubV5TournamentCodeParametersV5Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/tournament-stub/v5/codes/:tournamentCode',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ tournamentCode: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/tournament-stub/v5/lobby-events/by-code/:tournamentCode',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ tournamentCode: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lol/tournament-stub/v5/providers',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(TournamentStubV5ProviderRegistrationParametersV5Schema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lol/tournament-stub/v5/tournaments',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(TournamentStubV5TournamentRegistrationParametersV5Schema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lol/tournament/v5/codes',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tournamentId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TournamentV5TournamentCodeParametersV5Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/tournament/v5/codes/:tournamentCode',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ tournamentCode: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lol/tournament/v5/codes/:tournamentCode',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ tournamentCode: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(TournamentV5TournamentCodeUpdateParametersV5Schema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/tournament/v5/games/by-code/:tournamentCode',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ tournamentCode: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/tournament/v5/lobby-events/by-code/:tournamentCode',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ tournamentCode: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lol/tournament/v5/providers',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(TournamentV5ProviderRegistrationParametersV5Schema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lol/tournament/v5/tournaments',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(TournamentV5TournamentRegistrationParametersV5Schema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
