import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ChampionMasteryV4ChampionMasteryDtoSchema,
  ChampionV3ChampionInfoSchema,
  ClashV1PlayerDtoSchema,
  ClashV1TeamDtoSchema,
  ClashV1TournamentDtoSchema,
  LeagueExpV4LeagueEntryDTOSchema,
  LeagueV4LeagueListDTOSchema,
  LeagueV4LeagueEntryDTOSchema,
  LolChallengesV1ChallengeConfigInfoDtoSchema,
  LolChallengesV1ApexPlayerInfoDtoSchema,
  LolChallengesV1PlayerInfoDtoSchema,
  LolStatusV4PlatformDataDtoSchema,
  MatchV5ReplayDTOSchema,
  MatchV5MatchDtoSchema,
  MatchV5TimelineDtoSchema,
  SpectatorTftV5CurrentGameInfoSchema,
  SpectatorV5CurrentGameInfoSchema,
  SummonerV4SummonerDTOSchema,
  TournamentStubV5TournamentCodeParametersV5Schema,
  TournamentStubV5TournamentCodeV5DTOSchema,
  TournamentStubV5LobbyEventV5DTOWrapperSchema,
  TournamentStubV5ProviderRegistrationParametersV5Schema,
  TournamentStubV5TournamentRegistrationParametersV5Schema,
  TournamentV5TournamentCodeParametersV5Schema,
  TournamentV5TournamentCodeV5DTOSchema,
  TournamentV5TournamentCodeUpdateParametersV5Schema,
  TournamentV5TournamentGamesV5Schema,
  TournamentV5LobbyEventV5DTOWrapperSchema,
  TournamentV5ProviderRegistrationParametersV5Schema,
  TournamentV5TournamentRegistrationParametersV5Schema,
} from '../components'

export const lolHandler = new Hono()
  .get(
    '/lol/champion-mastery/v4/champion-masteries/by-puuid/:encryptedPUUID',
    describeRoute({
      tags: ['champion-mastery-v4'],
      summary: 'Get all champion mastery entries sorted by number of champion points descending.',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#champion-mastery-v4/GET_getAllChampionMasteriesByPUUID',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(ChampionMasteryV4ChampionMasteryDtoSchema)),
              ),
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'champion-mastery-v4.getAllChampionMasteriesByPUUID',
      description:
        'Get all champion mastery entries sorted by number of champion points descending.',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ encryptedPUUID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/champion-mastery/v4/champion-masteries/by-puuid/:encryptedPUUID/by-champion/:championId',
    describeRoute({
      tags: ['champion-mastery-v4'],
      summary: 'Get a champion mastery by puuid and champion ID.',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#champion-mastery-v4/GET_getChampionMasteryByPUUID',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ChampionMasteryV4ChampionMasteryDtoSchema),
              ),
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'champion-mastery-v4.getChampionMasteryByPUUID',
      description: 'Get a champion mastery by puuid and champion ID.',
    }),
    validator(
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
    describeRoute({
      tags: ['champion-mastery-v4'],
      summary:
        'Get specified number of top champion mastery entries sorted by number of champion points descending.',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#champion-mastery-v4/GET_getTopChampionMasteriesByPUUID',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(ChampionMasteryV4ChampionMasteryDtoSchema)),
              ),
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'champion-mastery-v4.getTopChampionMasteriesByPUUID',
      description:
        'Get specified number of top champion mastery entries sorted by number of champion points descending.',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ encryptedPUUID: Schema.String }))),
    validator(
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
    describeRoute({
      tags: ['champion-mastery-v4'],
      summary:
        "Get a player's total champion mastery score, which is the sum of individual champion mastery levels.",
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#champion-mastery-v4/GET_getChampionMasteryScoreByPUUID',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'champion-mastery-v4.getChampionMasteryScoreByPUUID',
      description:
        "Get a player's total champion mastery score, which is the sum of individual champion mastery levels.",
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ encryptedPUUID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/platform/v3/champion-rotations',
    describeRoute({
      tags: ['champion-v3'],
      summary:
        'Returns champion rotations, including free-to-play and low-level free-to-play rotations (REST)',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#champion-v3/GET_getChampionInfo',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ChampionV3ChampionInfoSchema)),
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'champion-v3.getChampionInfo',
      description:
        'Returns champion rotations, including free-to-play and low-level free-to-play rotations (REST)',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/clash/v1/players/by-puuid/:puuid',
    describeRoute({
      tags: ['clash-v1'],
      summary: 'Get players by puuid',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#clash-v1/GET_getPlayersByPUUID',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ClashV1PlayerDtoSchema))),
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'clash-v1.getPlayersByPUUID',
      description:
        'Get players by puuid\n## Implementation Notes\nThis endpoint returns a list of active Clash players for a given PUUID. If a summoner registers for multiple tournaments at the same time (e.g., Saturday and Sunday) then both registrations would appear in this list.',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ puuid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/clash/v1/teams/:teamId',
    describeRoute({
      tags: ['clash-v1'],
      summary: 'Get team by ID.',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#clash-v1/GET_getTeamById',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ClashV1TeamDtoSchema)),
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'clash-v1.getTeamById',
      description: 'Get team by ID.',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/clash/v1/tournaments',
    describeRoute({
      tags: ['clash-v1'],
      summary: 'Get all active or upcoming tournaments.',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#clash-v1/GET_getTournaments',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ClashV1TournamentDtoSchema))),
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'clash-v1.getTournaments',
      description: 'Get all active or upcoming tournaments.',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/clash/v1/tournaments/by-team/:teamId',
    describeRoute({
      tags: ['clash-v1'],
      summary: 'Get tournament by team ID.',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#clash-v1/GET_getTournamentByTeam',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ClashV1TournamentDtoSchema)),
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'clash-v1.getTournamentByTeam',
      description: 'Get tournament by team ID.',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/clash/v1/tournaments/:tournamentId',
    describeRoute({
      tags: ['clash-v1'],
      summary: 'Get tournament by ID.',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#clash-v1/GET_getTournamentById',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ClashV1TournamentDtoSchema)),
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'clash-v1.getTournamentById',
      description: 'Get tournament by ID.',
    }),
    validator(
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
    describeRoute({
      tags: ['league-exp-v4'],
      summary: 'Get all the league entries.',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#league-exp-v4/GET_getLeagueEntries',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(LeagueExpV4LeagueEntryDTOSchema)),
              ),
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'league-exp-v4.getLeagueEntries',
      description: 'Get all the league entries.',
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['league-v4'],
      summary: 'Get the challenger league for given queue.',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#league-v4/GET_getChallengerLeague',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LeagueV4LeagueListDTOSchema)),
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'league-v4.getChallengerLeague',
      description: 'Get the challenger league for given queue.',
    }),
    validator(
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
    describeRoute({
      tags: ['league-v4'],
      summary: 'Get league entries in all queues for a given puuid',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#league-v4/GET_getLeagueEntriesByPUUID',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(LeagueV4LeagueEntryDTOSchema)),
              ),
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'league-v4.getLeagueEntriesByPUUID',
      description: 'Get league entries in all queues for a given puuid',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ encryptedPUUID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/league/v4/entries/:queue/:tier/:division',
    describeRoute({
      tags: ['league-v4'],
      summary: 'Get all the league entries.',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#league-v4/GET_getLeagueEntries',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(LeagueV4LeagueEntryDTOSchema)),
              ),
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'league-v4.getLeagueEntries',
      description: 'Get all the league entries.',
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['league-v4'],
      summary: 'Get the grandmaster league of a specific queue.',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#league-v4/GET_getGrandmasterLeague',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LeagueV4LeagueListDTOSchema)),
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'league-v4.getGrandmasterLeague',
      description: 'Get the grandmaster league of a specific queue.',
    }),
    validator(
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
    describeRoute({
      tags: ['league-v4'],
      summary: 'Get the master league for given queue.',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#league-v4/GET_getMasterLeague',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LeagueV4LeagueListDTOSchema)),
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'league-v4.getMasterLeague',
      description: 'Get the master league for given queue.',
    }),
    validator(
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
    '/lol/challenges/v1/challenges/config',
    describeRoute({
      tags: ['lol-challenges-v1'],
      summary:
        'List of all basic challenge configuration information (includes all translations for names and descriptions)',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#lol-challenges-v1/GET_getAllChallengeConfigs',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(LolChallengesV1ChallengeConfigInfoDtoSchema),
                ),
              ),
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'lol-challenges-v1.getAllChallengeConfigs',
      description:
        'List of all basic challenge configuration information (includes all translations for names and descriptions)',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/challenges/v1/challenges/percentiles',
    describeRoute({
      tags: ['lol-challenges-v1'],
      summary:
        'Map of level to percentile of players who have achieved it - keys: ChallengeId -> Season -> Level -> percentile of players who achieved it',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#lol-challenges-v1/GET_getAllChallengePercentiles',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Record(Schema.String, Schema.Number)),
                ),
              ),
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'lol-challenges-v1.getAllChallengePercentiles',
      description:
        'Map of level to percentile of players who have achieved it - keys: ChallengeId -> Season -> Level -> percentile of players who achieved it',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/challenges/v1/challenges/:challengeId/config',
    describeRoute({
      tags: ['lol-challenges-v1'],
      summary: 'Get challenge configuration (REST)',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#lol-challenges-v1/GET_getChallengeConfigs',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(LolChallengesV1ChallengeConfigInfoDtoSchema),
              ),
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'lol-challenges-v1.getChallengeConfigs',
      description: 'Get challenge configuration (REST)',
    }),
    validator(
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
    describeRoute({
      tags: ['lol-challenges-v1'],
      summary:
        'Return top players for each level. Level must be MASTER, GRANDMASTER or CHALLENGER.',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#lol-challenges-v1/GET_getChallengeLeaderboards',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(LolChallengesV1ApexPlayerInfoDtoSchema)),
              ),
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'lol-challenges-v1.getChallengeLeaderboards',
      description:
        'Return top players for each level. Level must be MASTER, GRANDMASTER or CHALLENGER.',
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['lol-challenges-v1'],
      summary: 'Map of level to percentile of players who have achieved it',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#lol-challenges-v1/GET_getChallengePercentiles',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Number)),
              ),
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'lol-challenges-v1.getChallengePercentiles',
      description: 'Map of level to percentile of players who have achieved it',
    }),
    validator(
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
    describeRoute({
      tags: ['lol-challenges-v1'],
      summary: 'Returns player information with list of all progressed challenges (REST)',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#lol-challenges-v1/GET_getPlayerData',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LolChallengesV1PlayerInfoDtoSchema)),
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'lol-challenges-v1.getPlayerData',
      description: 'Returns player information with list of all progressed challenges (REST)',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ puuid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/rso-match/v1/matches/ids',
    describeRoute({
      tags: ['lol-rso-match-v1'],
      summary: 'Get a list of match ids by player access token - Includes custom matches',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#lol-rso-match-v1/GET_getMatchIds',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'lol-rso-match-v1.getMatchIds',
      security: [{ rso: ['openid'] }],
      description: 'Get a list of match ids by player access token - Includes custom matches',
    }),
    validator(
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
    describeRoute({
      tags: ['lol-rso-match-v1'],
      summary: 'Get a match by match id',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#lol-rso-match-v1/GET_getMatch',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MatchV5MatchDtoSchema)),
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'lol-rso-match-v1.getMatch',
      security: [{ rso: ['openid'] }],
      description: 'Get a match by match id',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ matchId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/rso-match/v1/matches/:matchId/timeline',
    describeRoute({
      tags: ['lol-rso-match-v1'],
      summary: 'Get a match timeline by match id',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#lol-rso-match-v1/GET_getTimeline',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MatchV5TimelineDtoSchema)),
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'lol-rso-match-v1.getTimeline',
      security: [{ rso: ['openid'] }],
      description: 'Get a match timeline by match id',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ matchId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/status/v4/platform-data',
    describeRoute({
      tags: ['lol-status-v4'],
      summary: 'Get League of Legends status for the given platform.',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#lol-status-v4/GET_getPlatformData',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LolStatusV4PlatformDataDtoSchema)),
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'lol-status-v4.getPlatformData',
      description: 'Get League of Legends status for the given platform.',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/match/v5/matches/by-puuid/:puuid/ids',
    describeRoute({
      tags: ['match-v5'],
      summary: 'Get a list of match ids by puuid',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#match-v5/GET_getMatchIdsByPUUID',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'match-v5.getMatchIdsByPUUID',
      description: 'Get a list of match ids by puuid',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ puuid: Schema.String }))),
    validator(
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
  .get(
    '/lol/match/v5/matches/replays',
    describeRoute({
      tags: ['match-v5'],
      summary: 'Get player replays by access token',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#match-v5/GET_getReplayByAccessToken',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MatchV5ReplayDTOSchema)),
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'match-v5.getReplayByAccessToken',
      security: [{ rso: ['openid'] }],
      description: 'Get player replays by access token',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/match/v5/matches/:matchId',
    describeRoute({
      tags: ['match-v5'],
      summary: 'Get a match by match id',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#match-v5/GET_getMatch',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MatchV5MatchDtoSchema)),
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'match-v5.getMatch',
      description: 'Get a match by match id',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ matchId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/match/v5/matches/:matchId/timeline',
    describeRoute({
      tags: ['match-v5'],
      summary: 'Get a match timeline by match id',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#match-v5/GET_getTimeline',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MatchV5TimelineDtoSchema)),
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'match-v5.getTimeline',
      description: 'Get a match timeline by match id',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ matchId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/spectator/tft/v5/active-games/by-puuid/:encryptedPUUID',
    describeRoute({
      tags: ['spectator-tft-v5'],
      summary: 'Get current game information for the given puuid.',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#spectator-tft-v5/GET_getCurrentGameInfoByPuuid',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SpectatorTftV5CurrentGameInfoSchema)),
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'spectator-tft-v5.getCurrentGameInfoByPuuid',
      description: 'Get current game information for the given puuid.',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ encryptedPUUID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/spectator/v5/active-games/by-summoner/:encryptedPUUID',
    describeRoute({
      tags: ['spectator-v5'],
      summary: 'Get current game information for the given puuid.',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#spectator-v5/GET_getCurrentGameInfoByPuuid',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SpectatorV5CurrentGameInfoSchema)),
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'spectator-v5.getCurrentGameInfoByPuuid',
      description: 'Get current game information for the given puuid.',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ encryptedPUUID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/summoner/v4/summoners/by-puuid/:encryptedPUUID',
    describeRoute({
      tags: ['summoner-v4'],
      summary: 'Get a summoner by PUUID.',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#summoner-v4/GET_getByPUUID',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SummonerV4SummonerDTOSchema)),
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'summoner-v4.getByPUUID',
      description: 'Get a summoner by PUUID.',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ encryptedPUUID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/summoner/v4/summoners/me',
    describeRoute({
      tags: ['summoner-v4'],
      summary: 'Get a summoner by access token.',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#summoner-v4/GET_getByAccessToken',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SummonerV4SummonerDTOSchema)),
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'summoner-v4.getByAccessToken',
      security: [{ rso: ['openid'] }],
      description: 'Get a summoner by access token.',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lol/tournament-stub/v5/codes',
    describeRoute({
      tags: ['tournament-stub-v5'],
      summary: 'Create a tournament code for the given tournament - Stub method',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#tournament-stub-v5/POST_createTournamentCode',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'tournament-stub-v5.createTournamentCode',
      description: 'Create a tournament code for the given tournament - Stub method',
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(TournamentStubV5TournamentCodeParametersV5Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/tournament-stub/v5/codes/:tournamentCode',
    describeRoute({
      tags: ['tournament-stub-v5'],
      summary:
        'Returns the tournament code DTO associated with a tournament code string - Stub Method',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#tournament-stub-v5/GET_getTournamentCode',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(TournamentStubV5TournamentCodeV5DTOSchema),
              ),
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'tournament-stub-v5.getTournamentCode',
      description:
        'Returns the tournament code DTO associated with a tournament code string - Stub Method',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tournamentCode: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/tournament-stub/v5/lobby-events/by-code/:tournamentCode',
    describeRoute({
      tags: ['tournament-stub-v5'],
      summary: 'Gets a list of lobby events by tournament code - Stub method',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#tournament-stub-v5/GET_getLobbyEventsByCode',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(TournamentStubV5LobbyEventV5DTOWrapperSchema),
              ),
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'tournament-stub-v5.getLobbyEventsByCode',
      description: 'Gets a list of lobby events by tournament code - Stub method',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tournamentCode: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lol/tournament-stub/v5/providers',
    describeRoute({
      tags: ['tournament-stub-v5'],
      summary: 'Creates a tournament provider and returns its ID - Stub method',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#tournament-stub-v5/POST_registerProviderData',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'tournament-stub-v5.registerProviderData',
      description:
        'Creates a tournament provider and returns its ID - Stub method\n## Implementation Notes\nProviders will need to call this endpoint first to register their callback URL and their API key with the tournament system before any other tournament provider endpoints will work.',
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(TournamentStubV5ProviderRegistrationParametersV5Schema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lol/tournament-stub/v5/tournaments',
    describeRoute({
      tags: ['tournament-stub-v5'],
      summary: 'Creates a tournament and returns its ID - Stub method',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#tournament-stub-v5/POST_registerTournament',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'tournament-stub-v5.registerTournament',
      description: 'Creates a tournament and returns its ID - Stub method',
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(TournamentStubV5TournamentRegistrationParametersV5Schema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lol/tournament/v5/codes',
    describeRoute({
      tags: ['tournament-v5'],
      summary: 'Create a tournament code for the given tournament.',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#tournament-v5/POST_createTournamentCode',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'tournament-v5.createTournamentCode',
      description: 'Create a tournament code for the given tournament.',
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(TournamentV5TournamentCodeParametersV5Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/tournament/v5/codes/:tournamentCode',
    describeRoute({
      tags: ['tournament-v5'],
      summary: 'Returns the tournament code DTO associated with a tournament code string.',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#tournament-v5/GET_getTournamentCode',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TournamentV5TournamentCodeV5DTOSchema)),
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'tournament-v5.getTournamentCode',
      description: 'Returns the tournament code DTO associated with a tournament code string.',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tournamentCode: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lol/tournament/v5/codes/:tournamentCode',
    describeRoute({
      tags: ['tournament-v5'],
      summary: 'Update the pick type, map, spectator type, or allowed puuids for a code.',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#tournament-v5/PUT_updateCode',
      },
      responses: {
        '200': { description: 'Success' },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'tournament-v5.updateCode',
      description: 'Update the pick type, map, spectator type, or allowed puuids for a code.',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tournamentCode: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(TournamentV5TournamentCodeUpdateParametersV5Schema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/tournament/v5/games/by-code/:tournamentCode',
    describeRoute({
      tags: ['tournament-v5'],
      summary: 'Get games details',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#tournament-v5/GET_getGames',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TournamentV5TournamentGamesV5Schema)),
              ),
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'tournament-v5.getGames',
      description:
        "Get games details\n## Implementation Notes\nAdditional endpoint to get tournament games. From this endpoint, you are able to get participants PUUID (the callback doesn't contain this info).\n\nYou can also use it to check if the game was recorded and validate callbacks. If the endpoint returns the game, it means a callback was attempted.\n\nThis will only work for tournament codes created after November 10, 2023.",
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tournamentCode: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lol/tournament/v5/lobby-events/by-code/:tournamentCode',
    describeRoute({
      tags: ['tournament-v5'],
      summary: 'Gets a list of lobby events by tournament code.',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#tournament-v5/GET_getLobbyEventsByCode',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TournamentV5LobbyEventV5DTOWrapperSchema)),
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'tournament-v5.getLobbyEventsByCode',
      description: 'Gets a list of lobby events by tournament code.',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tournamentCode: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lol/tournament/v5/providers',
    describeRoute({
      tags: ['tournament-v5'],
      summary: 'Creates a tournament provider and returns its ID.',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#tournament-v5/POST_registerProviderData',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'tournament-v5.registerProviderData',
      description:
        'Creates a tournament provider and returns its ID.\n## Implementation Notes\nProviders will need to call this endpoint first to register their callback URL and their API key with the tournament system before any other tournament provider endpoints will work.',
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(TournamentV5ProviderRegistrationParametersV5Schema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lol/tournament/v5/tournaments',
    describeRoute({
      tags: ['tournament-v5'],
      summary: 'Creates a tournament and returns its ID.',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#tournament-v5/POST_registerTournament',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'tournament-v5.registerTournament',
      description: 'Creates a tournament and returns its ID.',
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(TournamentV5TournamentRegistrationParametersV5Schema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
