import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const apiHandler = new Hono()
  .get(
    '/api/v1/games',
    describeRoute({
      description: 'all games (example parameters)',
      operationId: 'allGamesExampleParameters',
      responses: { '200': { description: '' } },
      summary: 'all games (example parameters)',
      tags: ['games'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'seasons[]': Type.Optional(Type.String({ examples: ['2018'] })),
          'team_ids[]': Type.Optional(Type.String({ examples: ['1'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/games/32881',
    describeRoute({
      description: 'specific game',
      operationId: 'specificGame',
      responses: { '200': { description: '' } },
      summary: 'specific game',
      tags: ['games'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/players',
    describeRoute({
      description: 'all players (search)',
      operationId: 'allPlayersSearch',
      responses: { '200': { description: '' } },
      summary: 'all players (search)',
      tags: ['players'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ search: Type.Optional(Type.String({ examples: ['lebron'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/players/237',
    describeRoute({
      description: 'specific player',
      operationId: 'specificPlayer',
      responses: { '200': { description: '' } },
      summary: 'specific player',
      tags: ['players'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/stats',
    describeRoute({
      description: 'all stats (example parameters)',
      operationId: 'allStatsExampleParameters',
      responses: { '200': { description: '' } },
      summary: 'all stats (example parameters)',
      tags: ['stats'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'season[]': Type.Optional(Type.String({ examples: ['2018'] })),
          'player_ids[]': Type.Optional(Type.String({ examples: ['237'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/teams',
    describeRoute({
      description: 'all teams',
      operationId: 'allTeams',
      responses: { '200': { description: '' } },
      summary: 'all teams',
      tags: ['teams'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/teams/1',
    describeRoute({
      description: 'specific team',
      operationId: 'specificTeam',
      responses: { '200': { description: '' } },
      summary: 'specific team',
      tags: ['teams'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
