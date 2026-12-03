import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  TftLeagueV1LeagueEntryDTOSchema,
  TftLeagueV1LeagueListDTOSchema,
  TftLeagueV1TopRatedLadderEntryDtoSchema,
  TftMatchV1MatchDtoSchema,
  TftStatusV1PlatformDataDtoSchema,
  TftSummonerV1SummonerDTOSchema,
} from '../components'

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
            'application/json': { schema: resolver(type(TftLeagueV1LeagueEntryDTOSchema).array()) },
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
    validator('param', type({ puuid: 'string' })),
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
          content: { 'application/json': { schema: resolver(TftLeagueV1LeagueListDTOSchema) } },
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
    validator('query', type({ 'queue?': "'RANKED_TFT' | 'RANKED_TFT_DOUBLE_UP'" })),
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
            'application/json': { schema: resolver(type(TftLeagueV1LeagueEntryDTOSchema).array()) },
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
      type({
        tier: "'DIAMOND' | 'EMERALD' | 'PLATINUM' | 'GOLD' | 'SILVER' | 'BRONZE' | 'IRON'",
        division: "'I' | 'II' | 'III' | 'IV'",
      }),
    ),
    validator(
      'query',
      type({
        'queue?': "'RANKED_TFT' | 'RANKED_TFT_DOUBLE_UP'",
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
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
          content: { 'application/json': { schema: resolver(TftLeagueV1LeagueListDTOSchema) } },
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
    validator('query', type({ 'queue?': "'RANKED_TFT' | 'RANKED_TFT_DOUBLE_UP'" })),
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
          content: { 'application/json': { schema: resolver(TftLeagueV1LeagueListDTOSchema) } },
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
    validator('query', type({ 'queue?': "'RANKED_TFT' | 'RANKED_TFT_DOUBLE_UP'" })),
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
              schema: resolver(type(TftLeagueV1TopRatedLadderEntryDtoSchema).array()),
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
    validator('param', type({ queue: "'RANKED_TFT_TURBO'" })),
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
          content: { 'application/json': { schema: resolver(type('string[]')) } },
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
    validator('param', type({ puuid: 'string' })),
    validator(
      'query',
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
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
          content: { 'application/json': { schema: resolver(TftMatchV1MatchDtoSchema) } },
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
    validator('param', type({ matchId: 'string' })),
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
          content: { 'application/json': { schema: resolver(TftStatusV1PlatformDataDtoSchema) } },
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
          content: { 'application/json': { schema: resolver(TftSummonerV1SummonerDTOSchema) } },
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
    validator('param', type({ encryptedPUUID: 'string' })),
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
          content: { 'application/json': { schema: resolver(TftSummonerV1SummonerDTOSchema) } },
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
