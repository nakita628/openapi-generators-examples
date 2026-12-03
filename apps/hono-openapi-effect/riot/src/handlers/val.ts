import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ValConsoleMatchV1MatchDtoSchema,
  ValConsoleMatchV1MatchlistDtoSchema,
  ValConsoleMatchV1RecentMatchesDtoSchema,
  ValConsoleRankedV1LeaderboardDtoSchema,
  ValContentV1ContentDtoSchema,
  ValMatchV1MatchDtoSchema,
  ValMatchV1MatchlistDtoSchema,
  ValMatchV1RecentMatchesDtoSchema,
  ValRankedV1LeaderboardDtoSchema,
  ValStatusV1PlatformDataDtoSchema,
} from '../components'

export const valHandler = new Hono()
  .get(
    '/val/match/console/v1/matches/:matchId',
    describeRoute({
      tags: ['val-console-match-v1'],
      summary: 'Get match by id',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#val-console-match-v1/GET_getMatch',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ValConsoleMatchV1MatchDtoSchema)),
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
      operationId: 'val-console-match-v1.getMatch',
      description: 'Get match by id',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ matchId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/val/match/console/v1/matchlists/by-puuid/:puuid',
    describeRoute({
      tags: ['val-console-match-v1'],
      summary: 'Get matchlist for games played by puuid and platform type',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#val-console-match-v1/GET_getMatchlist',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ValConsoleMatchV1MatchlistDtoSchema)),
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
      operationId: 'val-console-match-v1.getMatchlist',
      description: 'Get matchlist for games played by puuid and platform type',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ puuid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ platformType: Schema.Literals(['playstation', 'xbox']) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/val/match/console/v1/recent-matches/by-queue/:queue',
    describeRoute({
      tags: ['val-console-match-v1'],
      summary: 'Get recent matches',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#val-console-match-v1/GET_getRecent',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ValConsoleMatchV1RecentMatchesDtoSchema)),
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
      operationId: 'val-console-match-v1.getRecent',
      description:
        'Get recent matches\n## Implementation Notes\nReturns a list of match ids that have completed in the last 10 minutes for live regions and 12 hours for the esports routing value. NA/LATAM/BR share a match history deployment. As such, recent matches will return a combined list of matches from those three regions. Requests are load balanced so you may see some inconsistencies as matches are added/removed from the list.',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queue: Schema.Literals([
            'console_unrated',
            'console_swiftplay',
            'console_hurm',
            'console_deathmatch',
            'console_competitive',
            'console_skirmish2v2',
            'console_skirmishascension1v1',
            'console_skirmishascension2v2',
            'console_abilitydraftarena',
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/val/console/ranked/v1/leaderboards/by-act/:actId',
    describeRoute({
      tags: ['val-console-ranked-v1'],
      summary: 'Get leaderboard for the competitive queue',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#val-console-ranked-v1/GET_getLeaderboard',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ValConsoleRankedV1LeaderboardDtoSchema)),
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
      operationId: 'val-console-ranked-v1.getLeaderboard',
      description: 'Get leaderboard for the competitive queue',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ actId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          platformType: Schema.Literals(['playstation', 'xbox']),
          startIndex: Schema.optionalKey(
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
          size: Schema.optionalKey(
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
    '/val/content/v1/contents',
    describeRoute({
      tags: ['val-content-v1'],
      summary: 'Get content optionally filtered by locale',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#val-content-v1/GET_getContent',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ValContentV1ContentDtoSchema)),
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
      operationId: 'val-content-v1.getContent',
      description: 'Get content optionally filtered by locale',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ locale: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/val/match/v1/matches/:matchId',
    describeRoute({
      tags: ['val-match-v1'],
      summary: 'Get match by id',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#val-match-v1/GET_getMatch',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ValMatchV1MatchDtoSchema)),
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
      operationId: 'val-match-v1.getMatch',
      description: 'Get match by id',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ matchId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/val/match/v1/matchlists/by-puuid/:puuid',
    describeRoute({
      tags: ['val-match-v1'],
      summary: 'Get matchlist for games played by puuid',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#val-match-v1/GET_getMatchlist',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ValMatchV1MatchlistDtoSchema)),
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
      operationId: 'val-match-v1.getMatchlist',
      description: 'Get matchlist for games played by puuid',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ puuid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/val/match/v1/recent-matches/by-queue/:queue',
    describeRoute({
      tags: ['val-match-v1'],
      summary: 'Get recent matches',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#val-match-v1/GET_getRecent',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ValMatchV1RecentMatchesDtoSchema)),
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
      operationId: 'val-match-v1.getRecent',
      description:
        'Get recent matches\n## Implementation Notes\nReturns a list of match ids that have completed in the last 10 minutes for live regions and 12 hours for the esports routing value. NA/LATAM/BR share a match history deployment. As such, recent matches will return a combined list of matches from those three regions. Requests are load balanced so you may see some inconsistencies as matches are added/removed from the list.',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queue: Schema.Literals([
            'competitive',
            'unrated',
            'spikerush',
            'tournamentmode',
            'deathmatch',
            'onefa',
            'ggteam',
            'hurm',
            'swiftplay',
            'skirmish2v2',
            'skirmishascension1v1',
            'skirmishascension2v2',
            'test',
            'abilitydraftarena',
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/val/ranked/v1/leaderboards/by-act/:actId',
    describeRoute({
      tags: ['val-ranked-v1'],
      summary: 'Get leaderboard for the competitive queue',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#val-ranked-v1/GET_getLeaderboard',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ValRankedV1LeaderboardDtoSchema)),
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
      operationId: 'val-ranked-v1.getLeaderboard',
      description: 'Get leaderboard for the competitive queue',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ actId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          size: Schema.optionalKey(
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
          startIndex: Schema.optionalKey(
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
    '/val/status/v1/platform-data',
    describeRoute({
      tags: ['val-status-v1'],
      summary: 'Get VALORANT status for the given platform.',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#val-status-v1/GET_getPlatformData',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ValStatusV1PlatformDataDtoSchema)),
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
      operationId: 'val-status-v1.getPlatformData',
      description: 'Get VALORANT status for the given platform.',
    }),
    (c) => { throw new Error('Not implemented') },
  )
