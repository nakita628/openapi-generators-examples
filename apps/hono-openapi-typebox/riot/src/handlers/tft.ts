import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TftLeagueV1LeagueEntryDTOSchema,
  TftLeagueV1LeagueListDTOSchema,
  TftLeagueV1TopRatedLadderEntryDtoSchema,
  TftMatchV1MatchDtoSchema,
  TftStatusV1PlatformDataDtoSchema,
  TftSummonerV1SummonerDTOSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const tftHandler = new Hono()
  .get(
    '/tft/league/v1/by-puuid/:puuid',
    describeRoute({
      tags: ['tft-league-v1'],
      summary: 'Get league entries in all queues for a given puuid',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#tft-league-v1/GET_getLeagueEntriesByPUUID',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(TftLeagueV1LeagueEntryDTOSchema))),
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
      operationId: 'tft-league-v1.getLeagueEntriesByPUUID',
      description: 'Get league entries in all queues for a given puuid',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ puuid: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tft/league/v1/challenger',
    describeRoute({
      tags: ['tft-league-v1'],
      summary: 'Get the challenger league.',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#tft-league-v1/GET_getChallengerLeague',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TftLeagueV1LeagueListDTOSchema)),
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
      operationId: 'tft-league-v1.getChallengerLeague',
      description: 'Get the challenger league.',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          queue: Type.Optional(
            Type.Union([Type.Literal('RANKED_TFT'), Type.Literal('RANKED_TFT_DOUBLE_UP')]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tft/league/v1/entries/:tier/:division',
    describeRoute({
      tags: ['tft-league-v1'],
      summary: 'Get all the league entries.',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#tft-league-v1/GET_getLeagueEntries',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(TftLeagueV1LeagueEntryDTOSchema))),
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
      operationId: 'tft-league-v1.getLeagueEntries',
      description: 'Get all the league entries.',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          tier: Type.Union([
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
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          queue: Type.Optional(
            Type.Union([Type.Literal('RANKED_TFT'), Type.Literal('RANKED_TFT_DOUBLE_UP')]),
          ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tft/league/v1/grandmaster',
    describeRoute({
      tags: ['tft-league-v1'],
      summary: 'Get the grandmaster league.',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#tft-league-v1/GET_getGrandmasterLeague',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TftLeagueV1LeagueListDTOSchema)),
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
      operationId: 'tft-league-v1.getGrandmasterLeague',
      description: 'Get the grandmaster league.',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          queue: Type.Optional(
            Type.Union([Type.Literal('RANKED_TFT'), Type.Literal('RANKED_TFT_DOUBLE_UP')]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tft/league/v1/master',
    describeRoute({
      tags: ['tft-league-v1'],
      summary: 'Get the master league.',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#tft-league-v1/GET_getMasterLeague',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TftLeagueV1LeagueListDTOSchema)),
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
      operationId: 'tft-league-v1.getMasterLeague',
      description: 'Get the master league.',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          queue: Type.Optional(
            Type.Union([Type.Literal('RANKED_TFT'), Type.Literal('RANKED_TFT_DOUBLE_UP')]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tft/league/v1/rated-ladders/:queue/top',
    describeRoute({
      tags: ['tft-league-v1'],
      summary: 'Get the top rated ladder for given queue',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#tft-league-v1/GET_getTopRatedLadder',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TftLeagueV1TopRatedLadderEntryDtoSchema)),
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
      operationId: 'tft-league-v1.getTopRatedLadder',
      description: 'Get the top rated ladder for given queue',
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ queue: Type.Literal('RANKED_TFT_TURBO') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tft/match/v1/matches/by-puuid/:puuid/ids',
    describeRoute({
      tags: ['tft-match-v1'],
      summary: 'Get a list of match ids by PUUID',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#tft-match-v1/GET_getMatchIdsByPUUID',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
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
      operationId: 'tft-match-v1.getMatchIdsByPUUID',
      description: 'Get a list of match ids by PUUID',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ puuid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tft/match/v1/matches/:matchId',
    describeRoute({
      tags: ['tft-match-v1'],
      summary: 'Get a match by match id',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#tft-match-v1/GET_getMatch',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TftMatchV1MatchDtoSchema)) },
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
      operationId: 'tft-match-v1.getMatch',
      description: 'Get a match by match id',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ matchId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tft/status/v1/platform-data',
    describeRoute({
      tags: ['tft-status-v1'],
      summary: 'Get Teamfight Tactics status for the given platform.',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#tft-status-v1/GET_getPlatformData',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TftStatusV1PlatformDataDtoSchema)),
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
      operationId: 'tft-status-v1.getPlatformData',
      description: 'Get Teamfight Tactics status for the given platform.',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tft/summoner/v1/summoners/by-puuid/:encryptedPUUID',
    describeRoute({
      tags: ['tft-summoner-v1'],
      summary: 'Get a summoner by PUUID.',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#tft-summoner-v1/GET_getByPUUID',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TftSummonerV1SummonerDTOSchema)),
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
      operationId: 'tft-summoner-v1.getByPUUID',
      description: 'Get a summoner by PUUID.',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ encryptedPUUID: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tft/summoner/v1/summoners/me',
    describeRoute({
      tags: ['tft-summoner-v1'],
      summary: 'Get a summoner by access token.',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#tft-summoner-v1/GET_getByAccessToken',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TftSummonerV1SummonerDTOSchema)),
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
      operationId: 'tft-summoner-v1.getByAccessToken',
      security: [{ rso: ['openid'] }],
      description: 'Get a summoner by access token.',
    }),
    (c) => { throw new Error('Not implemented') },
  )
