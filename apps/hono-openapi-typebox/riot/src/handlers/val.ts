import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
              schema: resolver(toStandardSchemaV1(ValConsoleMatchV1MatchDtoSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ matchId: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(ValConsoleMatchV1MatchlistDtoSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ puuid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          platformType: Type.Union([Type.Literal('playstation'), Type.Literal('xbox')]),
        }),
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
              schema: resolver(toStandardSchemaV1(ValConsoleMatchV1RecentMatchesDtoSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          queue: Type.Union([
            Type.Literal('console_unrated'),
            Type.Literal('console_swiftplay'),
            Type.Literal('console_hurm'),
            Type.Literal('console_deathmatch'),
            Type.Literal('console_competitive'),
            Type.Literal('console_skirmish2v2'),
            Type.Literal('console_skirmishascension1v1'),
            Type.Literal('console_skirmishascension2v2'),
            Type.Literal('console_abilitydraftarena'),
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
              schema: resolver(toStandardSchemaV1(ValConsoleRankedV1LeaderboardDtoSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ actId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          platformType: Type.Union([Type.Literal('playstation'), Type.Literal('xbox')]),
          startIndex: Type.Optional(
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
          size: Type.Optional(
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
              schema: resolver(toStandardSchemaV1(ValContentV1ContentDtoSchema)),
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
    validator('query', toStandardSchemaV1(Type.Object({ locale: Type.Optional(Type.String()) }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ValMatchV1MatchDtoSchema)) },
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
    validator('param', toStandardSchemaV1(Type.Object({ matchId: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(ValMatchV1MatchlistDtoSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ puuid: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(ValMatchV1RecentMatchesDtoSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          queue: Type.Union([
            Type.Literal('competitive'),
            Type.Literal('unrated'),
            Type.Literal('spikerush'),
            Type.Literal('tournamentmode'),
            Type.Literal('deathmatch'),
            Type.Literal('onefa'),
            Type.Literal('ggteam'),
            Type.Literal('hurm'),
            Type.Literal('swiftplay'),
            Type.Literal('skirmish2v2'),
            Type.Literal('skirmishascension1v1'),
            Type.Literal('skirmishascension2v2'),
            Type.Literal('test'),
            Type.Literal('abilitydraftarena'),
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
              schema: resolver(toStandardSchemaV1(ValRankedV1LeaderboardDtoSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ actId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          size: Type.Optional(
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
          startIndex: Type.Optional(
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
              schema: resolver(toStandardSchemaV1(ValStatusV1PlatformDataDtoSchema)),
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
