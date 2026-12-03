import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DfsSlateSchema, PlayerSchema, PlayerGameProjectionSchema } from '../components'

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
    '/:format/DfsSlatesByDate/:date',
    describeRoute({
      operationId: 'DfsSlatesByDate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(DfsSlateSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Dfs Slates By Date',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Union([Type.Literal('json'), Type.Literal('xml')]),
          date: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/InjuredPlayers/:competition',
    describeRoute({
      description:
        'This endpoint provides all currently injured soccer players by competition, along with injury details.',
      operationId: 'InjuredPlayersByCompetition',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(PlayerSchema))) },
          },
          description: '',
        },
      },
      summary: 'Injured Players By Competition',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
          ),
          competition: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameProjectionStatsByCompetition/:competition/:date',
    describeRoute({
      operationId: 'ProjectedPlayerGameStatsByCompetitionWDfsSalaries',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PlayerGameProjectionSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Projected Player Game Stats by Competition (w/ DFS Salaries)',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
          ),
          competition: Type.String(),
          date: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameProjectionStatsByDate/:date',
    describeRoute({
      operationId: 'ProjectedPlayerGameStatsByDateWDfsSalaries',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PlayerGameProjectionSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Projected Player Game Stats by Date (w/ DFS Salaries)',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
          ),
          date: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameProjectionStatsByPlayer/:date/:playerid',
    describeRoute({
      operationId: 'ProjectedPlayerGameStatsByPlayerWDfsSalaries',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PlayerGameProjectionSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Projected Player Game Stats by Player (w/ DFS Salaries)',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
          ),
          date: Type.String(),
          playerid: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/UpcomingDfsSlatesByCompetition/:competitionId',
    describeRoute({
      operationId: 'UpcomingDfsSlatesByCompetition',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(DfsSlateSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Upcoming Dfs Slates By Competition',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Union([Type.Literal('json'), Type.Literal('xml')]),
          competitionId: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
