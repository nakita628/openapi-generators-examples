import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ConferenceSchema,
  GameSchema,
  PlayerSchema,
  SeasonSchema,
  StadiumSchema,
  TeamSchema,
  TeamGameSchema,
  TeamSeasonSchema,
  TournamentSchema,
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

export const formatHandler = new Hono()
  .get(
    '/:format/AreAnyGamesInProgress',
    describeRoute({
      description:
        'Returns <code>true</code> if there is at least one game being played at the time of the request or <code>false</code> if there are none.',
      operationId: 'AreGamesInProgress',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) } },
          description: '',
        },
      },
      summary: 'Are Games In Progress',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/CurrentSeason',
    describeRoute({
      operationId: 'CurrentSeason',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SeasonSchema)) } },
          description: '',
        },
      },
      summary: 'Current Season',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Games/:season',
    describeRoute({
      operationId: 'Schedules',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(GameSchema))) },
          },
          description: '',
        },
      },
      summary: 'Schedules',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
          ),
          season: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/GamesByDate/:date',
    describeRoute({
      operationId: 'GamesByDate',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(GameSchema))) },
          },
          description: '',
        },
      },
      summary: 'Games by Date',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
          ),
          date: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/InjuredPlayers',
    describeRoute({
      description:
        'This endpoint provides all currently injured college basketball players, along with injury details.',
      operationId: 'InjuredPlayers',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(PlayerSchema))) },
          },
          description: '',
        },
      },
      summary: 'Injured Players',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/LeagueHierarchy',
    describeRoute({
      operationId: 'LeagueHierarchy',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ConferenceSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'League Hierarchy',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Player/:playerid',
    describeRoute({
      operationId: 'PlayerDetailsByPlayer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PlayerSchema)) } },
          description: '',
        },
      },
      summary: 'Player Details by Player',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
          ),
          playerid: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Players',
    describeRoute({
      operationId: 'PlayerDetailsByActive',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(PlayerSchema))) },
          },
          description: '',
        },
      },
      summary: 'Player Details by Active',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Players/:team',
    describeRoute({
      operationId: 'PlayerDetailsByTeam',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(PlayerSchema))) },
          },
          description: '',
        },
      },
      summary: 'Player Details by Team',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
          ),
          team: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Stadiums',
    describeRoute({
      operationId: 'Stadiums',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(StadiumSchema))) },
          },
          description: '',
        },
      },
      summary: 'Stadiums',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/TeamGameStatsByDate/:date',
    describeRoute({
      operationId: 'TeamGameStatsByDate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(TeamGameSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Team Game Stats by Date',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
          ),
          date: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/TeamGameStatsBySeason/:season/:teamid/:numberofgames',
    describeRoute({
      description: 'Game by game log of total team statistics.',
      operationId: 'TeamGameLogsBySeason',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(TeamGameSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Team Game Logs By Season',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
          ),
          season: Type.String(),
          teamid: Type.String(),
          numberofgames: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/TeamSchedule/:season/:team',
    describeRoute({
      operationId: 'TeamSchedule',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(GameSchema))) },
          },
          description: '',
        },
      },
      summary: 'Team Schedule',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
          ),
          season: Type.String(),
          team: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/TeamSeasonStats/:season',
    describeRoute({
      operationId: 'TeamSeasonStats',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(TeamSeasonSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Team Season Stats',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
          ),
          season: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Tournament/:season',
    describeRoute({
      operationId: 'TournamentHierarchy',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TournamentSchema)) },
          },
          description: '',
        },
      },
      summary: 'Tournament Hierarchy',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
          ),
          season: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/teams',
    describeRoute({
      operationId: 'Teams',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(TeamSchema))) },
          },
          description: '',
        },
      },
      summary: 'Teams',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
