import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TeamHeroesResponseSchema,
  TeamMatchObjectResponseSchema,
  TeamObjectResponseSchema,
  TeamPlayersResponseSchema,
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

export const teamsHandler = new Hono()
  .get(
    '/teams',
    describeRoute({
      operationId: 'get_teams',
      summary: 'GET /teams',
      description: 'Get team data',
      tags: ['teams'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json; charset=utf-8': {
              schema: resolver(toStandardSchemaV1(Type.Array(TeamObjectResponseSchema))),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:team_id',
    describeRoute({
      operationId: 'get_teams_by_team_id',
      summary: 'GET /teams/{team_id}',
      description: 'Get data for a team',
      tags: ['teams'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json; charset=utf-8': {
              schema: resolver(toStandardSchemaV1(TeamObjectResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          team_id: Codec(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:team_id/matches',
    describeRoute({
      operationId: 'get_teams_by_team_id_select_matches',
      summary: 'GET /teams/{team_id}/matches',
      description: 'Get matches for a team',
      tags: ['teams'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json; charset=utf-8': {
              schema: resolver(toStandardSchemaV1(TeamMatchObjectResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          team_id: Codec(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:team_id/players',
    describeRoute({
      operationId: 'get_teams_by_team_id_select_players',
      summary: 'GET /teams/{team_id}/players',
      description: 'Get players who have played for a team',
      tags: ['teams'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json; charset=utf-8': {
              schema: resolver(toStandardSchemaV1(TeamPlayersResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          team_id: Codec(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:team_id/heroes',
    describeRoute({
      operationId: 'get_teams_by_team_id_select_heroes',
      summary: 'GET /teams/{team_id}/heroes',
      description: 'Get heroes for a team',
      tags: ['teams'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json; charset=utf-8': {
              schema: resolver(toStandardSchemaV1(TeamHeroesResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          team_id: Codec(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
